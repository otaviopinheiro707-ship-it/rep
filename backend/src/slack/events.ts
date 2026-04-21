import { Router, Request, Response } from 'express';
import crypto from 'crypto';
import { slackDb } from './db';
import { suggestReply } from './claudeApi';
import { getUserInfo } from './slackApi';

const router = Router();

function verifySignature(req: Request): boolean {
  const secret = process.env.SLACK_SIGNING_SECRET;
  if (!secret) return true; // skip in dev without secret

  const ts = req.headers['x-slack-request-timestamp'] as string;
  const sig = req.headers['x-slack-signature'] as string;
  if (!ts || !sig) return false;

  // Reject requests older than 5 minutes (replay attack prevention)
  if (Math.abs(Date.now() / 1000 - parseInt(ts, 10)) > 300) return false;

  const rawBody = req.body instanceof Buffer ? req.body.toString() : JSON.stringify(req.body);
  const base = `v0:${ts}:${rawBody}`;
  const expected = 'v0=' + crypto.createHmac('sha256', secret).update(base).digest('hex');

  try {
    return crypto.timingSafeEqual(Buffer.from(sig), Buffer.from(expected));
  } catch {
    return false;
  }
}

router.post('/', async (req: Request, res: Response) => {
  // express.raw() gives us a Buffer; parse JSON from it
  const payload = req.body instanceof Buffer
    ? JSON.parse(req.body.toString())
    : req.body;

  // Slack URL verification challenge (sent once during setup)
  if (payload?.type === 'url_verification') {
    return res.json({ challenge: payload.challenge });
  }

  if (!verifySignature(req)) {
    return res.status(401).json({ error: 'Invalid signature' });
  }

  // Acknowledge Slack immediately (must respond within 3 seconds)
  res.sendStatus(200);

  const event = payload?.event;
  if (!event || event.bot_id || event.subtype) return; // ignore bot messages

  const isDM = event.channel_type === 'im';
  const isMention = event.type === 'app_mention';
  if (!(isDM || isMention) || !event.text) return;

  // Process asynchronously after acknowledging
  (async () => {
    try {
      const workspace = await slackDb.getWorkspace();
      if (!workspace) return;

      const userInfo = await getUserInfo(workspace.bot_token, event.user).catch(() => null);
      const userName = userInfo?.real_name || userInfo?.name || event.user;

      const context = isDM ? 'Direct Message' : 'channel mention';
      const suggested = await suggestReply(event.text, context);

      await slackDb.addQueueItem({
        workspace_id: workspace.team_id,
        channel_id: event.channel,
        channel_name: isDM ? `DM · ${userName}` : (event.channel || ''),
        thread_ts: event.thread_ts || event.ts,
        user_id: event.user,
        user_name: userName,
        original_message: event.text,
        suggested_reply: suggested,
      });

      console.log(`[Slack] Queued message from ${userName} in ${context}`);
    } catch (err: any) {
      console.error('[Slack] Event processing error:', err.message);
    }
  })();
});

export default router;
