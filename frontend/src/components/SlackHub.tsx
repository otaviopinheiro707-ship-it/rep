import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './SlackHub.css';

// --- Types ---

interface QueueItem {
  id: string;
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
}

interface SlackChannel {
  id: string;
  name: string;
  is_private: boolean;
  is_member: boolean;
}

interface BroadcastList {
  id: string;
  name: string;
  channel_ids: string; // JSON string
  created_at: string;
}

interface WorkspaceStatus {
  connected: boolean;
  team_name: string | null;
  team_id: string | null;
}

type Tab = 'queue' | 'broadcast' | 'lists' | 'config';

// --- Helpers ---

function timeAgo(dateStr: string): string {
  const diff = Date.now() - new Date(dateStr).getTime();
  const mins = Math.floor(diff / 60000);
  if (mins < 1) return 'agora';
  if (mins < 60) return `${mins}m atrás`;
  const hrs = Math.floor(mins / 60);
  if (hrs < 24) return `${hrs}h atrás`;
  return `${Math.floor(hrs / 24)}d atrás`;
}

// --- Component ---

const SlackHub: React.FC = () => {
  const [tab, setTab] = useState<Tab>('queue');
  const [wsStatus, setWsStatus] = useState<WorkspaceStatus | null>(null);
  const [error, setError] = useState<string | null>(null);

  // Queue state
  const [queue, setQueue] = useState<QueueItem[]>([]);
  const [queueFilter, setQueueFilter] = useState('pending');
  const [loadingQueue, setLoadingQueue] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editText, setEditText] = useState('');

  // Broadcast state
  const [channels, setChannels] = useState<SlackChannel[]>([]);
  const [loadingChannels, setLoadingChannels] = useState(false);
  const [selectedChannels, setSelectedChannels] = useState<string[]>([]);
  const [broadcastText, setBroadcastText] = useState('');
  const [broadcastResult, setBroadcastResult] = useState<{ sent: number; failed: number } | null>(null);
  const [sending, setSending] = useState(false);

  // Lists state
  const [lists, setLists] = useState<BroadcastList[]>([]);
  const [newListName, setNewListName] = useState('');
  const [newListChannels, setNewListChannels] = useState<string[]>([]);
  const [activeListId, setActiveListId] = useState<string | null>(null);
  const [listMsg, setListMsg] = useState('');

  // --- Data fetchers ---

  const fetchStatus = async () => {
    try {
      const { data } = await axios.get('/api/slack/status');
      setWsStatus(data);
    } catch {
      setWsStatus({ connected: false, team_name: null, team_id: null });
    }
  };

  const fetchQueue = async (status = queueFilter) => {
    setLoadingQueue(true);
    try {
      const params = status ? { status } : {};
      const { data } = await axios.get('/api/slack/queue', { params });
      setQueue(data);
    } catch {
      setError('Erro ao carregar fila');
    } finally {
      setLoadingQueue(false);
    }
  };

  const fetchChannels = async () => {
    if (channels.length > 0) return;
    setLoadingChannels(true);
    try {
      const { data } = await axios.get('/api/slack/queue/channels');
      setChannels(data);
    } catch {
      // workspace not connected yet
    } finally {
      setLoadingChannels(false);
    }
  };

  const fetchLists = async () => {
    try {
      const { data } = await axios.get('/api/slack/queue/lists');
      setLists(data);
    } catch {
      setError('Erro ao carregar listas');
    }
  };

  // --- Lifecycle ---

  useEffect(() => {
    fetchStatus();
    const params = new URLSearchParams(window.location.search);
    if (params.get('slack_connected') === 'true') {
      window.history.replaceState({}, '', '/');
    }
    if (params.get('slack_error')) {
      setError(`Slack OAuth: ${params.get('slack_error')}`);
      window.history.replaceState({}, '', '/');
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (tab === 'queue') fetchQueue(queueFilter);
    if (tab === 'broadcast') fetchChannels();
    if (tab === 'lists') { fetchChannels(); fetchLists(); }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [tab]);

  useEffect(() => {
    if (tab === 'queue') fetchQueue(queueFilter);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [queueFilter]);

  // --- Queue actions ---

  const handleApprove = async (item: QueueItem) => {
    try {
      await axios.post(`/api/slack/queue/${item.id}/approve`);
      setQueue(prev => prev.map(q => q.id === item.id ? { ...q, status: 'sent' } : q));
    } catch (err: any) {
      setError(err.response?.data?.error || 'Erro ao aprovar');
    }
  };

  const handleReject = async (id: string) => {
    try {
      await axios.post(`/api/slack/queue/${id}/reject`);
      setQueue(prev => prev.map(q => q.id === id ? { ...q, status: 'rejected' } : q));
    } catch {
      setError('Erro ao rejeitar');
    }
  };

  const startEdit = (item: QueueItem) => {
    setEditingId(item.id);
    setEditText(item.edited_reply || item.suggested_reply);
  };

  const saveEdit = async (id: string) => {
    try {
      await axios.put(`/api/slack/queue/${id}`, { edited_reply: editText });
      setQueue(prev => prev.map(q => q.id === id ? { ...q, edited_reply: editText } : q));
      setEditingId(null);
    } catch {
      setError('Erro ao salvar edição');
    }
  };

  // --- Broadcast actions ---

  const toggleChannel = (id: string) =>
    setSelectedChannels(prev =>
      prev.includes(id) ? prev.filter(c => c !== id) : [...prev, id]
    );

  const handleBroadcast = async () => {
    if (!broadcastText || selectedChannels.length === 0) return;
    setSending(true);
    setBroadcastResult(null);
    try {
      const { data } = await axios.post('/api/slack/queue/broadcast', {
        text: broadcastText,
        channel_ids: selectedChannels,
      });
      setBroadcastResult(data);
      setBroadcastText('');
      setSelectedChannels([]);
    } catch (err: any) {
      setError(err.response?.data?.error || 'Erro ao enviar broadcast');
    } finally {
      setSending(false);
    }
  };

  // --- List actions ---

  const handleCreateList = async () => {
    if (!newListName || newListChannels.length === 0) return;
    try {
      await axios.post('/api/slack/queue/lists', {
        name: newListName,
        channel_ids: newListChannels,
      });
      setNewListName('');
      setNewListChannels([]);
      await fetchLists();
    } catch {
      setError('Erro ao criar lista');
    }
  };

  const handleDeleteList = async (id: string) => {
    try {
      await axios.delete(`/api/slack/queue/lists/${id}`);
      setLists(prev => prev.filter(l => l.id !== id));
    } catch {
      setError('Erro ao deletar lista');
    }
  };

  const handleListBroadcast = async (listId: string) => {
    if (!listMsg) return;
    try {
      const { data } = await axios.post(`/api/slack/queue/lists/${listId}/broadcast`, { text: listMsg });
      setListMsg('');
      setActiveListId(null);
      alert(`Enviado: ${data.sent} canal(is) | Falha: ${data.failed}`);
    } catch (err: any) {
      setError(err.response?.data?.error || 'Erro ao enviar');
    }
  };

  const pendingCount = queue.filter(q => q.status === 'pending').length;

  // --- Render ---

  return (
    <div className="sh-container">

      {/* Header */}
      <div className="sh-header">
        <div className="sh-title-group">
          <div className="sh-logo">
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none">
              <path d="M6 15a2 2 0 0 1-2 2 2 2 0 0 1-2-2 2 2 0 0 1 2-2h2v2z" fill="#E01E5A"/>
              <path d="M7 15a2 2 0 0 1 2-2 2 2 0 0 1 2 2v5a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-5z" fill="#E01E5A"/>
              <path d="M9 7a2 2 0 0 1-2-2 2 2 0 0 1 2-2 2 2 0 0 1 2 2v2H9z" fill="#36C5F0"/>
              <path d="M9 8a2 2 0 0 1 2 2 2 2 0 0 1-2 2H4a2 2 0 0 1-2-2 2 2 0 0 1 2-2h5z" fill="#36C5F0"/>
              <path d="M17 9a2 2 0 0 1 2-2 2 2 0 0 1 2 2 2 2 0 0 1-2 2h-2V9z" fill="#2EB67D"/>
              <path d="M16 9a2 2 0 0 1-2 2 2 2 0 0 1-2-2V4a2 2 0 0 1 2-2 2 2 0 0 1 2 2v5z" fill="#2EB67D"/>
              <path d="M15 17a2 2 0 0 1 2 2 2 2 0 0 1-2 2 2 2 0 0 1-2-2v-2h2z" fill="#ECB22E"/>
              <path d="M15 16a2 2 0 0 1-2-2 2 2 0 0 1 2-2h5a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-5z" fill="#ECB22E"/>
            </svg>
          </div>
          <div>
            <h2 className="sh-title">Slack Hub</h2>
            <p className="sh-subtitle">Fila de aprovação + broadcast · estilo Malcolm Gladwell</p>
          </div>
        </div>
        {wsStatus && (
          <div className={`sh-badge ${wsStatus.connected ? 'sh-badge--on' : 'sh-badge--off'}`}>
            <span className="sh-badge-dot" />
            {wsStatus.connected ? wsStatus.team_name : 'Desconectado'}
          </div>
        )}
      </div>

      {/* Error toast */}
      {error && (
        <div className="sh-error" onClick={() => setError(null)} role="alert">
          ⚠️ {error}
          <button className="sh-error-close">×</button>
        </div>
      )}

      {/* Tabs */}
      <div className="sh-tabs">
        <button className={`sh-tab ${tab === 'queue' ? 'sh-tab--active' : ''}`} onClick={() => setTab('queue')}>
          📥 Fila
          {pendingCount > 0 && <span className="sh-badge-count">{pendingCount}</span>}
        </button>
        <button className={`sh-tab ${tab === 'broadcast' ? 'sh-tab--active' : ''}`} onClick={() => setTab('broadcast')}>
          📢 Broadcast
        </button>
        <button className={`sh-tab ${tab === 'lists' ? 'sh-tab--active' : ''}`} onClick={() => setTab('lists')}>
          📋 Listas
        </button>
        <button className={`sh-tab ${tab === 'config' ? 'sh-tab--active' : ''}`} onClick={() => setTab('config')}>
          ⚙️ Config
        </button>
      </div>

      {/* ── TAB: QUEUE ── */}
      {tab === 'queue' && (
        <div className="sh-content">
          <div className="sh-queue-toolbar">
            <div className="sh-filters">
              {[
                { val: 'pending', label: '⏳ Pendentes' },
                { val: 'sent',    label: '✅ Enviados' },
                { val: 'rejected',label: '❌ Rejeitados' },
                { val: '',        label: '📋 Todos' },
              ].map(f => (
                <button
                  key={f.val}
                  className={`sh-filter-btn ${queueFilter === f.val ? 'sh-filter-btn--active' : ''}`}
                  onClick={() => setQueueFilter(f.val)}
                >
                  {f.label}
                </button>
              ))}
            </div>
            <button className="sh-btn sh-btn--ghost" onClick={() => fetchQueue(queueFilter)}>
              ↺ Atualizar
            </button>
          </div>

          {loadingQueue ? (
            <div className="sh-loading">Carregando fila…</div>
          ) : queue.length === 0 ? (
            <div className="sh-empty">
              <span className="sh-empty-icon">📭</span>
              <p>Nenhuma mensagem {queueFilter ? `com status "${queueFilter}"` : 'na fila'}</p>
              <small>Mencione o bot (@seubot) ou envie uma DM no Slack para gerar itens.</small>
            </div>
          ) : (
            <div className="sh-queue-list">
              {queue.map(item => (
                <div key={item.id} className={`sh-card sh-card--${item.status}`}>
                  <div className="sh-card-head">
                    <div className="sh-card-meta">
                      <span className="sh-meta-channel">
                        {item.channel_name || `#${item.channel_id}`}
                      </span>
                      <span className="sh-meta-user">@{item.user_name}</span>
                      <span className="sh-meta-time">{timeAgo(item.created_at)}</span>
                    </div>
                    <span className={`sh-status-tag sh-status-tag--${item.status}`}>
                      {item.status === 'pending'  && '⏳ Pendente'}
                      {item.status === 'sent'     && '✅ Enviado'}
                      {item.status === 'rejected' && '❌ Rejeitado'}
                    </span>
                  </div>

                  <div className="sh-message-block sh-message-block--original">
                    <label>Mensagem recebida</label>
                    <p>{item.original_message}</p>
                  </div>

                  <div className="sh-message-block sh-message-block--reply">
                    <label>
                      ✨ Sugestão Claude (estilo Gladwell)
                      {item.edited_reply && <span className="sh-edited-badge">editado</span>}
                    </label>

                    {editingId === item.id ? (
                      <>
                        <textarea
                          className="sh-edit-textarea"
                          rows={5}
                          value={editText}
                          onChange={e => setEditText(e.target.value)}
                          autoFocus
                        />
                        <div className="sh-edit-actions">
                          <button className="sh-btn sh-btn--primary" onClick={() => saveEdit(item.id)}>
                            Salvar
                          </button>
                          <button className="sh-btn sh-btn--ghost" onClick={() => setEditingId(null)}>
                            Cancelar
                          </button>
                        </div>
                      </>
                    ) : (
                      <p className="sh-reply-text">
                        {item.edited_reply || item.suggested_reply || '(gerando…)'}
                      </p>
                    )}
                  </div>

                  {item.status === 'pending' && editingId !== item.id && (
                    <div className="sh-card-actions">
                      <button className="sh-btn sh-btn--ghost" onClick={() => startEdit(item)}>
                        ✏️ Editar
                      </button>
                      <button className="sh-btn sh-btn--success" onClick={() => handleApprove(item)}>
                        ✅ Aprovar &amp; Enviar
                      </button>
                      <button className="sh-btn sh-btn--danger" onClick={() => handleReject(item.id)}>
                        ❌ Rejeitar
                      </button>
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* ── TAB: BROADCAST ── */}
      {tab === 'broadcast' && (
        <div className="sh-content">
          <div className="sh-broadcast-grid">
            <div className="sh-broadcast-compose">
              <label className="sh-label">Mensagem</label>
              <textarea
                className="sh-textarea"
                rows={6}
                value={broadcastText}
                onChange={e => setBroadcastText(e.target.value)}
                placeholder="Digite a mensagem para enviar aos canais selecionados…"
              />

              {broadcastResult && (
                <div className="sh-broadcast-result">
                  ✅ Enviado para <strong>{broadcastResult.sent}</strong> canal(is)
                  {broadcastResult.failed > 0 && ` · ❌ ${broadcastResult.failed} falha(s)`}
                </div>
              )}

              <button
                className="sh-btn sh-btn--primary sh-btn--full"
                onClick={handleBroadcast}
                disabled={!broadcastText || selectedChannels.length === 0 || sending}
              >
                {sending
                  ? 'Enviando…'
                  : `📢 Enviar para ${selectedChannels.length} canal(is)`}
              </button>
            </div>

            <div className="sh-channel-picker">
              <div className="sh-channel-picker-head">
                <label className="sh-label">
                  Canais <span className="sh-count-badge">{selectedChannels.length}</span>
                </label>
                <div className="sh-select-actions">
                  <button className="sh-link-btn" onClick={() => setSelectedChannels(channels.map(c => c.id))}>
                    Todos
                  </button>
                  <button className="sh-link-btn" onClick={() => setSelectedChannels([])}>
                    Nenhum
                  </button>
                </div>
              </div>

              {loadingChannels ? (
                <div className="sh-loading">Carregando canais…</div>
              ) : channels.length === 0 ? (
                <p className="sh-no-channels">
                  Conecte o Slack na aba ⚙️ Config para ver os canais disponíveis.
                </p>
              ) : (
                <div className="sh-channels-list">
                  {channels.map(ch => (
                    <label key={ch.id} className={`sh-channel-item ${selectedChannels.includes(ch.id) ? 'sh-channel-item--selected' : ''}`}>
                      <input
                        type="checkbox"
                        checked={selectedChannels.includes(ch.id)}
                        onChange={() => toggleChannel(ch.id)}
                      />
                      <span>{ch.is_private ? '🔒' : '#'} {ch.name}</span>
                    </label>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* ── TAB: LISTS ── */}
      {tab === 'lists' && (
        <div className="sh-content">
          <div className="sh-lists-grid">
            {/* Existing lists */}
            <div>
              <h3 className="sh-section-title">Listas salvas</h3>
              {lists.length === 0 ? (
                <div className="sh-empty">
                  <span className="sh-empty-icon">📋</span>
                  <p>Nenhuma lista criada ainda</p>
                </div>
              ) : lists.map(list => {
                const ids: string[] = JSON.parse(list.channel_ids);
                return (
                  <div key={list.id} className="sh-list-card">
                    <div className="sh-list-card-head">
                      <div>
                        <strong>{list.name}</strong>
                        <span className="sh-count-badge">{ids.length} canal(is)</span>
                      </div>
                      <button className="sh-icon-btn" onClick={() => handleDeleteList(list.id)} title="Deletar lista">
                        🗑️
                      </button>
                    </div>

                    <div className="sh-channel-tags">
                      {ids.slice(0, 6).map(id => {
                        const ch = channels.find(c => c.id === id);
                        return <span key={id} className="sh-tag">#{ch?.name || id}</span>;
                      })}
                      {ids.length > 6 && <span className="sh-tag sh-tag--more">+{ids.length - 6}</span>}
                    </div>

                    {activeListId === list.id ? (
                      <div className="sh-list-broadcast">
                        <textarea
                          className="sh-textarea sh-textarea--sm"
                          rows={3}
                          value={listMsg}
                          onChange={e => setListMsg(e.target.value)}
                          placeholder="Mensagem para esta lista…"
                          autoFocus
                        />
                        <div className="sh-edit-actions">
                          <button
                            className="sh-btn sh-btn--primary"
                            onClick={() => handleListBroadcast(list.id)}
                            disabled={!listMsg}
                          >
                            📢 Enviar
                          </button>
                          <button className="sh-btn sh-btn--ghost" onClick={() => setActiveListId(null)}>
                            Cancelar
                          </button>
                        </div>
                      </div>
                    ) : (
                      <button className="sh-btn sh-btn--outline sh-btn--sm" onClick={() => { setActiveListId(list.id); setListMsg(''); }}>
                        📢 Broadcast para lista
                      </button>
                    )}
                  </div>
                );
              })}
            </div>

            {/* Create new list */}
            <div>
              <h3 className="sh-section-title">Nova lista</h3>
              <div className="sh-new-list-form">
                <label className="sh-label">Nome</label>
                <input
                  type="text"
                  className="sh-input"
                  value={newListName}
                  onChange={e => setNewListName(e.target.value)}
                  placeholder="Ex: Time de Produto"
                />

                <label className="sh-label" style={{ marginTop: 16 }}>
                  Canais <span className="sh-count-badge">{newListChannels.length}</span>
                </label>
                <div className="sh-channels-list sh-channels-list--sm">
                  {channels.map(ch => (
                    <label
                      key={ch.id}
                      className={`sh-channel-item ${newListChannels.includes(ch.id) ? 'sh-channel-item--selected' : ''}`}
                    >
                      <input
                        type="checkbox"
                        checked={newListChannels.includes(ch.id)}
                        onChange={() =>
                          setNewListChannels(prev =>
                            prev.includes(ch.id) ? prev.filter(c => c !== ch.id) : [...prev, ch.id]
                          )
                        }
                      />
                      <span>{ch.is_private ? '🔒' : '#'} {ch.name}</span>
                    </label>
                  ))}
                </div>

                <button
                  className="sh-btn sh-btn--primary sh-btn--full"
                  style={{ marginTop: 16 }}
                  onClick={handleCreateList}
                  disabled={!newListName || newListChannels.length === 0}
                >
                  + Criar Lista
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ── TAB: CONFIG ── */}
      {tab === 'config' && (
        <div className="sh-content">
          <div className="sh-config-grid">

            <div className="sh-config-card">
              <h3>Status da Conexão</h3>
              {wsStatus?.connected ? (
                <>
                  <div className="sh-conn-status sh-conn-status--on">✓ Conectado</div>
                  <div className="sh-conn-detail">
                    <span>Workspace</span>
                    <strong>{wsStatus.team_name}</strong>
                  </div>
                  <div className="sh-conn-detail">
                    <span>Team ID</span>
                    <code>{wsStatus.team_id}</code>
                  </div>
                  <a href="/api/slack/oauth/install" className="sh-btn sh-btn--outline" style={{ marginTop: 16, display: 'inline-block' }}>
                    ↺ Reconectar
                  </a>
                </>
              ) : (
                <>
                  <div className="sh-conn-status sh-conn-status--off">✗ Não conectado</div>
                  <p className="sh-config-hint">
                    Instale o app no Slack para ativar o hub de aprovação e broadcast.
                  </p>
                  <a href="/api/slack/oauth/install" className="sh-btn sh-btn--primary sh-btn--install">
                    Conectar ao Slack
                  </a>
                </>
              )}
            </div>

            <div className="sh-config-card">
              <h3>Setup em 6 passos</h3>
              <ol className="sh-steps">
                <li>Acesse <strong>api.slack.com/apps</strong> → crie um app "From scratch"</li>
                <li>
                  <strong>OAuth &amp; Permissions</strong> → Bot Token Scopes:<br />
                  <code>chat:write, channels:read, groups:read, im:history, mpim:history, app_mentions:read, users:read</code>
                </li>
                <li>
                  <strong>Event Subscriptions</strong> → Request URL:<br />
                  <code>[SUA_URL_REPLIT]/api/slack/events</code>
                </li>
                <li>
                  Subscribe to bot events: <code>app_mention</code> e <code>message.im</code>
                </li>
                <li>
                  Configure as variáveis de ambiente no Replit Secrets:<br />
                  <code>SLACK_CLIENT_ID · SLACK_CLIENT_SECRET · SLACK_SIGNING_SECRET · ANTHROPIC_API_KEY · APP_URL</code>
                </li>
                <li>Clique em <strong>Conectar ao Slack</strong> e autorize o app</li>
              </ol>
            </div>

            <div className="sh-config-card sh-config-card--full">
              <h3>Como funciona</h3>
              <div className="sh-flow">
                <div className="sh-flow-step">
                  <span className="sh-flow-num">1</span>
                  <p>Alguém menciona o bot ou envia DM no Slack</p>
                </div>
                <span className="sh-flow-arrow">→</span>
                <div className="sh-flow-step">
                  <span className="sh-flow-num">2</span>
                  <p>Claude gera sugestão no estilo Malcolm Gladwell</p>
                </div>
                <span className="sh-flow-arrow">→</span>
                <div className="sh-flow-step">
                  <span className="sh-flow-num">3</span>
                  <p>Você aprova, edita ou rejeita na aba Fila</p>
                </div>
                <span className="sh-flow-arrow">→</span>
                <div className="sh-flow-step">
                  <span className="sh-flow-num">4</span>
                  <p>Mensagem aprovada é enviada no thread original</p>
                </div>
              </div>
            </div>

          </div>
        </div>
      )}
    </div>
  );
};

export default SlackHub;
