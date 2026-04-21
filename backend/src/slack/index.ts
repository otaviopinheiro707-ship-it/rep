import { Router } from 'express';
import oauthRouter from './oauth';
import eventsRouter from './events';
import queueRouter from './queue';
import { slackDb } from './db';

const router = Router();

router.use('/oauth', oauthRouter);
router.use('/events', eventsRouter);
router.use('/queue', queueRouter);

router.get('/status', async (_req, res) => {
  try {
    const workspace = await slackDb.getWorkspace();
    res.json({
      connected: !!workspace,
      team_name: workspace?.team_name || null,
      team_id: workspace?.team_id || null,
    });
  } catch {
    res.status(500).json({ error: 'Failed to get Slack status' });
  }
});

export { slackDb };
export default router;
