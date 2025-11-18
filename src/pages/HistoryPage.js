import { useMemo, useState } from 'react';
import PropTypes from 'prop-types';
import RatingSelector from '../components/RatingSelector';

function HistoryPage({ conversations, onLoadConversation }) {
  const [conversationFilter, setConversationFilter] = useState('all');
  const [feedbackFilter, setFeedbackFilter] = useState('all');

  const filteredConversations = useMemo(() => {
    if (conversationFilter === 'all') {
      return conversations;
    }
    return conversations.filter((conversation) => Math.round(conversation.rating) === Number(conversationFilter));
  }, [conversationFilter, conversations]);

  const filteredFeedback = useMemo(() => {
    if (feedbackFilter === 'all') {
      return conversations;
    }
    return conversations.filter((conversation) => Math.round(conversation.rating) === Number(feedbackFilter));
  }, [feedbackFilter, conversations]);

  return (
    <div className="history-page">
      <header className="history-header">
        <div>
          <p className="label">Past Conversations</p>
          <h2>Conversation History</h2>
          <p className="subtitle">Revisit every prompt, response, and feedback in one place.</p>
        </div>
      </header>

      <div className="history-filters">
        <label htmlFor="conversation-filter">Filter by rating</label>
        <select
          id="conversation-filter"
          value={conversationFilter}
          onChange={(event) => setConversationFilter(event.target.value)}
        >
          <option value="all">All</option>
          {[5, 4, 3, 2, 1].map((score) => (
            <option value={score} key={score}>
              {score} stars
            </option>
          ))}
        </select>
      </div>

      <div className="history-grid">
        {filteredConversations.map((conversation) => (
          <article className="history-card" key={conversation.id}>
            <div className="history-card-header">
              <div>
                <h3>{conversation.title}</h3>
                <p className="card-meta">
                  {conversation.day || 'Today'} · {conversation.savedAt}
                </p>
              </div>
              <button type="button" onClick={() => onLoadConversation(conversation.id)}>
                View Chat
              </button>
            </div>
            <div className="history-messages">
              {conversation.messages.map((message) => (
                <div key={message.id} className={`history-message ${message.sender}`}>
                  <span className="history-author">{message.sender === 'ai' ? 'Soul AI' : 'You'}</span>
                  <p>{message.text}</p>
                </div>
              ))}
            </div>
            <div className="history-feedback">
              <RatingSelector value={conversation.rating} readOnly compact />
              <p>{conversation.feedback}</p>
            </div>
          </article>
        ))}
        {filteredConversations.length === 0 && (
          <div className="empty-card">
            <p>No conversations match the selected filter.</p>
          </div>
        )}
      </div>

      <section className="feedback-board">
        <div className="feedback-board-header">
          <div>
            <p className="label">Feedback Center</p>
            <h3>All feedback across conversations</h3>
          </div>
          <select value={feedbackFilter} onChange={(event) => setFeedbackFilter(event.target.value)}>
            <option value="all">All ratings</option>
            {[5, 4, 3, 2, 1].map((score) => (
              <option value={score} key={`board-${score}`}>
                {score} stars & above
              </option>
            ))}
          </select>
        </div>
        <ul className="feedback-list">
          {filteredFeedback.map((conversation) => (
            <li key={`feedback-${conversation.id}`}>
              <div>
                <h4>{conversation.title}</h4>
                <p>{conversation.feedback}</p>
              </div>
              <RatingSelector value={conversation.rating} readOnly compact />
            </li>
          ))}
          {filteredFeedback.length === 0 && <p className="empty-state">No feedback for the selected rating.</p>}
        </ul>
      </section>
    </div>
  );
}

HistoryPage.propTypes = {
  conversations: PropTypes.arrayOf(PropTypes.shape({ id: PropTypes.string.isRequired })).isRequired,
  onLoadConversation: PropTypes.func.isRequired,
};

export default HistoryPage;

