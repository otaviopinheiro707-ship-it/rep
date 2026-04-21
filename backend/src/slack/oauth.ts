import { Router } from 'express';
import { exchangeCode } from './slackApi';
import { slackDb } from './db';

const router = Router();

const SCOPES = [
  'chat:write',
  'channels:read',
  'groups:read',
  'im:history',
  'mpim:history',
  'app_mentions:read',
  'users:read',
].join(',');

router.get('/install', (_req, res) => {
  const clientId = process.env.SLACK_CLIENT_ID;
  if (!clientId) {
    return res.status(500).send('SLACK_CLIENT_ID not configured');
  }
  const appUrl = process.env.APP_URL || `http://localhost:${process.env.PORT || 5000}`;
  const url = new URL('https://slack.com/oauth/v2/authorize');
  url.searchParams.set('client_id', clientId);
  url.searchParams.set('scope', SCOPES);
  url.searchParams.set('redirect_uri', `${appUrl}/api/slack/oauth/callback`);
  res.redirect(url.toString());
});

router.get('/callback', async (req, res) => {
  const { code, error } = req.query;
  if (error) {
    return res.redirect(`/?slack_error=${encodeURIComponent(String(error))}`);
  }
  if (!code) {
    return res.redirect('/?slack_error=missing_code');
  }
  try {
    const tokenData = await exchangeCode(String(code));
    await slackDb.saveWorkspace({
      team_id: tokenData.team.id,
      team_name: tokenData.team.name,
      bot_token: tokenData.access_token,
      bot_user_id: tokenData.bot_user_id || '',
    });
    res.redirect('/?slack_connected=true');
  } catch (err: any) {
    console.error('Slack OAuth error:', err.message);
    res.redirect('/?slack_error=oauth_failed');
  }
});

export default router;
