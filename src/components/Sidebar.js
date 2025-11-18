import PropTypes from 'prop-types';
import { Link } from 'react-router-dom';

function Sidebar({
  conversations,
  onNewChat,
  onShowHistory,
  onSelectConversation,
  activeConversationId,
  currentPath,
}) {
  return (
    <aside className="sidebar">
      <div className="brand">
        <div className="brand-icon">🧠</div>
        <div>
          <p className="brand-label">Bot AI</p>
          <span className="brand-caption">Feel free to explore!</span>
        </div>
      </div>

      <div className="sidebar-actions">
        <Link
          to="/"
          className="sidebar-btn primary"
          onClick={() => {
            onNewChat();
          }}
        >
          New Chat
        </Link>
        <Link
          to="/history"
          className={`sidebar-btn ${currentPath === '/history' ? 'active' : ''}`}
          onClick={() => {
            onShowHistory();
          }}
        >
          Past Conversations
        </Link>
      </div>

      <div className="saved-chats-panel">
        <p className="panel-title">Saved Chats</p>
        {conversations.length === 0 ? (
          <p className="empty-state">No saved conversations yet.</p>
        ) : (
          <ul>
            {conversations.slice(0, 5).map((conversation) => (
              <li key={conversation.id}>
                <button
                  type="button"
                  className={`saved-chat ${conversation.id === activeConversationId ? 'selected' : ''}`}
                  onClick={() => onSelectConversation(conversation.id)}
                >
                  <span className="chat-title">{conversation.title}</span>
                  <span className="chat-meta">{conversation.savedAt}</span>
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>
    </aside>
  );
}

Sidebar.propTypes = {
  conversations: PropTypes.arrayOf(PropTypes.shape({ id: PropTypes.string.isRequired })).isRequired,
  onNewChat: PropTypes.func.isRequired,
  onShowHistory: PropTypes.func.isRequired,
  onSelectConversation: PropTypes.func.isRequired,
  activeConversationId: PropTypes.string,
  currentPath: PropTypes.string.isRequired,
};

Sidebar.defaultProps = {
  activeConversationId: null,
};

export default Sidebar;

