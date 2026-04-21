import { Router, Request, Response } from 'express';
import { slackDb } from './db';
import { postMessage, getChannels } from './slackApi';

const router = Router();

// --- Queue endpoints ---

router.get('/', async (req: Request, res: Response) => {
  try {
    const items = await slackDb.getQueue(req.query.status as string | undefined);
    res.json(items);
  } catch {
    res.status(500).json({ error: 'Failed to fetch queue' });
  }
});

router.put('/:id', async (req: Request, res: Response) => {
  try {
    const { edited_reply } = req.body;
    if (typeof edited_reply !== 'string') {
      return res.status(400).json({ error: 'edited_reply required' });
    }
    await slackDb.updateQueueItem(req.params.id, { edited_reply });
    res.json({ success: true });
  } catch {
    res.status(500).json({ error: 'Failed to update item' });
  }
});

router.post('/:id/approve', async (req: Request, res: Response) => {
  try {
    const item = await slackDb.getQueueItem(req.params.id);
    if (!item) return res.status(404).json({ error: 'Item not found' });
    if (item.status === 'sent') return res.status(400).json({ error: 'Already sent' });

    const workspace = await slackDb.getWorkspace();
    if (!workspace) return res.status(400).json({ error: 'No Slack workspace connected' });

    const text = item.edited_reply || item.suggested_reply;
    await postMessage(workspace.bot_token, item.channel_id, text, item.thread_ts);
    await slackDb.updateQueueItem(item.id, { status: 'sent' });

    res.json({ success: true });
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

router.post('/:id/reject', async (req: Request, res: Response) => {
  try {
    await slackDb.updateQueueItem(req.params.id, { status: 'rejected' });
    res.json({ success: true });
  } catch {
    res.status(500).json({ error: 'Failed to reject item' });
  }
});

// --- Channel endpoints ---

router.get('/channels', async (_req: Request, res: Response) => {
  try {
    const workspace = await slackDb.getWorkspace();
    if (!workspace) return res.status(400).json({ error: 'No Slack workspace connected' });
    const channels = await getChannels(workspace.bot_token);
    res.json(channels);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

// --- Broadcast endpoints ---

router.post('/broadcast', async (req: Request, res: Response) => {
  try {
    const { text, channel_ids } = req.body;
    if (!text || !Array.isArray(channel_ids) || channel_ids.length === 0) {
      return res.status(400).json({ error: 'text and channel_ids are required' });
    }
    const workspace = await slackDb.getWorkspace();
    if (!workspace) return res.status(400).json({ error: 'No Slack workspace connected' });

    const results = await Promise.allSettled(
      channel_ids.map((id: string) => postMessage(workspace.bot_token, id, text))
    );

    res.json({
      sent: results.filter(r => r.status === 'fulfilled').length,
      failed: results.filter(r => r.status === 'rejected').length,
      total: channel_ids.length,
    });
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

// --- Saved lists endpoints ---

router.get('/lists', async (_req: Request, res: Response) => {
  try {
    const workspace = await slackDb.getWorkspace();
    if (!workspace) return res.status(400).json({ error: 'No Slack workspace connected' });
    const lists = await slackDb.getBroadcastLists(workspace.team_id);
    res.json(lists);
  } catch {
    res.status(500).json({ error: 'Failed to fetch lists' });
  }
});

router.post('/lists', async (req: Request, res: Response) => {
  try {
    const { name, channel_ids } = req.body;
    if (!name || !Array.isArray(channel_ids) || channel_ids.length === 0) {
      return res.status(400).json({ error: 'name and channel_ids are required' });
    }
    const workspace = await slackDb.getWorkspace();
    if (!workspace) return res.status(400).json({ error: 'No Slack workspace connected' });

    const id = await slackDb.saveBroadcastList(workspace.team_id, name, channel_ids);
    res.json({ id });
  } catch {
    res.status(500).json({ error: 'Failed to create list' });
  }
});

router.delete('/lists/:id', async (req: Request, res: Response) => {
  try {
    await slackDb.deleteBroadcastList(req.params.id);
    res.json({ success: true });
  } catch {
    res.status(500).json({ error: 'Failed to delete list' });
  }
});

router.post('/lists/:id/broadcast', async (req: Request, res: Response) => {
  try {
    const { text } = req.body;
    if (!text) return res.status(400).json({ error: 'text is required' });

    const list = await slackDb.getBroadcastList(req.params.id);
    if (!list) return res.status(404).json({ error: 'List not found' });

    const workspace = await slackDb.getWorkspace();
    if (!workspace) return res.status(400).json({ error: 'No Slack workspace connected' });

    const channelIds: string[] = JSON.parse(list.channel_ids);
    const results = await Promise.allSettled(
      channelIds.map(id => postMessage(workspace.bot_token, id, text))
    );

    res.json({
      sent: results.filter(r => r.status === 'fulfilled').length,
      failed: results.filter(r => r.status === 'rejected').length,
      total: channelIds.length,
    });
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

export default router;
