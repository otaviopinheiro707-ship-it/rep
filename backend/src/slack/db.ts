import { db } from '../database/init';
import { v4 as uuidv4 } from 'uuid';

export interface SlackWorkspace {
  id: string;
  team_id: string;
  team_name: string;
  bot_token: string;
  bot_user_id: string;
  created_at: string;
}

export interface SlackQueueItem {
  id: string;
  workspace_id: string;
  channel_id: string;
  channel_name: string;
  thread_ts: string | null;
  user_id: string;
  user_name: string;
  original_message: string;
  suggested_reply: string;
  edited_reply: string | null;
  status: 'pending' | 'approved' | 'rejected' | 'sent';
  created_at: string;
  updated_at: string;
}

export interface SlackBroadcastList {
  id: string;
  workspace_id: string;
  name: string;
  channel_ids: string; // JSON array string
  created_at: string;
}

export const slackDb = {
  createTables(): Promise<void> {
    return new Promise((resolve, reject) => {
      db.serialize(() => {
        db.run(`
          CREATE TABLE IF NOT EXISTS slack_workspace (
            id TEXT PRIMARY KEY,
            team_id TEXT UNIQUE NOT NULL,
            team_name TEXT NOT NULL,
            bot_token TEXT NOT NULL,
            bot_user_id TEXT DEFAULT '',
            created_at DATETIME DEFAULT CURRENT_TIMESTAMP
          )
        `);

        db.run(`
          CREATE TABLE IF NOT EXISTS slack_message_queue (
            id TEXT PRIMARY KEY,
            workspace_id TEXT NOT NULL,
            channel_id TEXT NOT NULL,
            channel_name TEXT DEFAULT '',
            thread_ts TEXT,
            user_id TEXT NOT NULL,
            user_name TEXT DEFAULT '',
            original_message TEXT NOT NULL,
            suggested_reply TEXT DEFAULT '',
            edited_reply TEXT,
            status TEXT CHECK(status IN ('pending','approved','rejected','sent')) DEFAULT 'pending',
            created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
            updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
          )
        `);

        db.run(`
          CREATE TABLE IF NOT EXISTS slack_broadcast_lists (
            id TEXT PRIMARY KEY,
            workspace_id TEXT NOT NULL,
            name TEXT NOT NULL,
            channel_ids TEXT NOT NULL DEFAULT '[]',
            created_at DATETIME DEFAULT CURRENT_TIMESTAMP
          )
        `, (err) => {
          if (err) reject(err);
          else resolve();
        });
      });
    });
  },

  saveWorkspace(data: Omit<SlackWorkspace, 'id' | 'created_at'>): Promise<void> {
    return new Promise((resolve, reject) => {
      db.run(
        `INSERT INTO slack_workspace (id, team_id, team_name, bot_token, bot_user_id)
         VALUES (?, ?, ?, ?, ?)
         ON CONFLICT(team_id) DO UPDATE SET
           team_name = excluded.team_name,
           bot_token = excluded.bot_token,
           bot_user_id = excluded.bot_user_id`,
        [uuidv4(), data.team_id, data.team_name, data.bot_token, data.bot_user_id],
        (err) => err ? reject(err) : resolve()
      );
    });
  },

  getWorkspace(): Promise<SlackWorkspace | null> {
    return new Promise((resolve, reject) => {
      db.get(
        'SELECT * FROM slack_workspace ORDER BY created_at DESC LIMIT 1',
        (err, row: SlackWorkspace) => {
          if (err) reject(err);
          else resolve(row || null);
        }
      );
    });
  },

  addQueueItem(data: {
    workspace_id: string;
    channel_id: string;
    channel_name: string;
    thread_ts?: string | null;
    user_id: string;
    user_name: string;
    original_message: string;
    suggested_reply: string;
  }): Promise<string> {
    return new Promise((resolve, reject) => {
      const id = uuidv4();
      db.run(
        `INSERT INTO slack_message_queue
         (id, workspace_id, channel_id, channel_name, thread_ts, user_id, user_name, original_message, suggested_reply)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        [id, data.workspace_id, data.channel_id, data.channel_name,
         data.thread_ts || null, data.user_id, data.user_name,
         data.original_message, data.suggested_reply],
        (err) => err ? reject(err) : resolve(id)
      );
    });
  },

  getQueue(status?: string): Promise<SlackQueueItem[]> {
    return new Promise((resolve, reject) => {
      const query = status
        ? `SELECT * FROM slack_message_queue WHERE status = ? ORDER BY created_at DESC LIMIT 100`
        : `SELECT * FROM slack_message_queue ORDER BY created_at DESC LIMIT 100`;
      db.all(query, status ? [status] : [], (err, rows: SlackQueueItem[]) => {
        if (err) reject(err);
        else resolve(rows || []);
      });
    });
  },

  getQueueItem(id: string): Promise<SlackQueueItem | null> {
    return new Promise((resolve, reject) => {
      db.get(
        'SELECT * FROM slack_message_queue WHERE id = ?',
        [id],
        (err, row: SlackQueueItem) => {
          if (err) reject(err);
          else resolve(row || null);
        }
      );
    });
  },

  updateQueueItem(
    id: string,
    updates: Partial<Pick<SlackQueueItem, 'status' | 'edited_reply'>>
  ): Promise<void> {
    return new Promise((resolve, reject) => {
      const fields = Object.keys(updates).map(k => `${k} = ?`).join(', ');
      const values = [...Object.values(updates), new Date().toISOString(), id];
      db.run(
        `UPDATE slack_message_queue SET ${fields}, updated_at = ? WHERE id = ?`,
        values,
        (err) => err ? reject(err) : resolve()
      );
    });
  },

  saveBroadcastList(workspace_id: string, name: string, channel_ids: string[]): Promise<string> {
    return new Promise((resolve, reject) => {
      const id = uuidv4();
      db.run(
        `INSERT INTO slack_broadcast_lists (id, workspace_id, name, channel_ids) VALUES (?, ?, ?, ?)`,
        [id, workspace_id, name, JSON.stringify(channel_ids)],
        (err) => err ? reject(err) : resolve(id)
      );
    });
  },

  getBroadcastLists(workspace_id: string): Promise<SlackBroadcastList[]> {
    return new Promise((resolve, reject) => {
      db.all(
        'SELECT * FROM slack_broadcast_lists WHERE workspace_id = ? ORDER BY created_at DESC',
        [workspace_id],
        (err, rows: SlackBroadcastList[]) => {
          if (err) reject(err);
          else resolve(rows || []);
        }
      );
    });
  },

  getBroadcastList(id: string): Promise<SlackBroadcastList | null> {
    return new Promise((resolve, reject) => {
      db.get(
        'SELECT * FROM slack_broadcast_lists WHERE id = ?',
        [id],
        (err, row: SlackBroadcastList) => {
          if (err) reject(err);
          else resolve(row || null);
        }
      );
    });
  },

  deleteBroadcastList(id: string): Promise<void> {
    return new Promise((resolve, reject) => {
      db.run(
        'DELETE FROM slack_broadcast_lists WHERE id = ?',
        [id],
        (err) => err ? reject(err) : resolve()
      );
    });
  },
};
