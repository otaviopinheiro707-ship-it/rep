import axios from 'axios';

const API = 'https://slack.com/api';

function authHeader(token: string) {
  return { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' };
}

export async function postMessage(
  token: string,
  channel: string,
  text: string,
  thread_ts?: string | null
): Promise<any> {
  const { data } = await axios.post(
    `${API}/chat.postMessage`,
    { channel, text, ...(thread_ts ? { thread_ts } : {}) },
    { headers: authHeader(token) }
  );
  if (!data.ok) throw new Error(`Slack error: ${data.error}`);
  return data;
}

export async function getChannels(token: string): Promise<any[]> {
  const channels: any[] = [];
  let cursor = '';
  do {
    const { data } = await axios.get(`${API}/conversations.list`, {
      headers: { Authorization: `Bearer ${token}` },
      params: {
        types: 'public_channel,private_channel',
        limit: 200,
        exclude_archived: true,
        ...(cursor ? { cursor } : {}),
      },
    });
    if (!data.ok) break;
    channels.push(...(data.channels || []));
    cursor = data.response_metadata?.next_cursor || '';
  } while (cursor);
  return channels;
}

export async function getUserInfo(token: string, userId: string): Promise<any> {
  const { data } = await axios.get(`${API}/users.info`, {
    headers: { Authorization: `Bearer ${token}` },
    params: { user: userId },
  });
  return data.ok ? data.user : null;
}

export async function exchangeCode(code: string): Promise<any> {
  const { data } = await axios.post(`${API}/oauth.v2.access`, null, {
    params: {
      client_id: process.env.SLACK_CLIENT_ID,
      client_secret: process.env.SLACK_CLIENT_SECRET,
      code,
    },
  });
  if (!data.ok) throw new Error(`OAuth error: ${data.error}`);
  return data;
}
