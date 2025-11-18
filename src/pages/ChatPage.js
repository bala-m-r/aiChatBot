import { useEffect, useMemo, useState } from 'react';
import PropTypes from 'prop-types';
import MessageBubble from '../components/MessageBubble';
import RatingSelector from '../components/RatingSelector';
import { quickReplies as defaultPrompts } from '../data/sampleData';

function ChatPage({
  quickReplies,
  messages,
  rating,
  feedback,
  onAsk,
  onReactionChange,
  onRatingChange,
  onFeedbackChange,
  onSaveConversation,
  statusMessage,
  isReadOnly,
  onExitSaved,
}) {
  const [inputValue, setInputValue] = useState('');
  const prompts = useMemo(() => quickReplies || defaultPrompts, [quickReplies]);

  useEffect(() => {
    setInputValue('');
  }, [messages, isReadOnly]);

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!inputValue.trim() || isReadOnly) {
      return;
    }
    onAsk(inputValue);
    setInputValue('');
  };

  const handleQuickAsk = (prompt) => {
    if (isReadOnly) {
      return;
    }
    onAsk(prompt);
  };

  return (
    <div className="chat-page">
      <header className="page-header">
        <h1>Bot AI</h1>
        <p>Your personal assistant that remembers every chat.</p>
      </header>

      <section className="hero-panel">
        <div>
          <p className="label">Bot AI</p>
          <h2>How Can I Help You Today?</h2>
          <div className="hero-icon" aria-hidden="true">
            <span />
          </div>
        </div>
        <div className="quick-replies">
          {prompts.map((prompt) => (
            <button
              key={prompt.id}
              className="quick-card"
              onClick={() => handleQuickAsk(prompt.prompt)}
              disabled={isReadOnly}
            >
              <strong>{prompt.prompt}</strong>
              <span>{prompt.helper}</span>
            </button>
          ))}
        </div>
      </section>

      {isReadOnly && (
        <div className="saved-banner">
          <p>You are viewing a saved conversation. Start a new chat to continue.</p>
          <button onClick={onExitSaved}>Start New Chat</button>
        </div>
      )}

      <section className="chat-window">
        {messages.length === 0 ? (
          <div className="empty-chat">
            <p>Ask anything to get started.</p>
          </div>
        ) : (
          <div className="message-list">
            {messages.map((message) => (
              <MessageBubble
                key={message.id}
                message={message}
                onReactionChange={onReactionChange}
                disabled={isReadOnly}
              />
            ))}
          </div>
        )}
      </section>

      <form className="chat-input" onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Message Bot AI..."
          value={inputValue}
          onChange={(event) => setInputValue(event.target.value)}
          disabled={isReadOnly}
        />
        <div className="chat-actions">
          <button type="submit" className="ask-btn" disabled={isReadOnly}>
            Ask
          </button>
          <button type="button" className="save-btn" onClick={onSaveConversation} disabled={isReadOnly}>
            Save
          </button>
        </div>
      </form>
      {statusMessage && <p className="status-text">{statusMessage}</p>}

      <section className="feedback-section">
        <div className="feedback-card">
          <div>
            <h3>Rate this conversation</h3>
            <p>Use the likert scale to let us know how the answers felt.</p>
          </div>
          <RatingSelector
            value={rating}
            onChange={onRatingChange}
            readOnly={isReadOnly}
          />
        </div>
        <div className="feedback-card">
          <h3>Share additional feedback</h3>
          {isReadOnly ? (
            <p className="saved-feedback">{feedback || 'No feedback provided.'}</p>
          ) : (
            <textarea
              rows="3"
              placeholder="Type your thoughts…"
              value={feedback}
              onChange={(event) => onFeedbackChange(event.target.value)}
            />
          )}
        </div>
      </section>
    </div>
  );
}

ChatPage.propTypes = {
  quickReplies: PropTypes.arrayOf(
    PropTypes.shape({
      id: PropTypes.string.isRequired,
      prompt: PropTypes.string.isRequired,
      helper: PropTypes.string.isRequired,
    }),
  ),
  messages: PropTypes.arrayOf(PropTypes.shape({ id: PropTypes.string.isRequired })).isRequired,
  rating: PropTypes.number,
  feedback: PropTypes.string,
  onAsk: PropTypes.func.isRequired,
  onReactionChange: PropTypes.func.isRequired,
  onRatingChange: PropTypes.func.isRequired,
  onFeedbackChange: PropTypes.func.isRequired,
  onSaveConversation: PropTypes.func.isRequired,
  statusMessage: PropTypes.string,
  isReadOnly: PropTypes.bool,
  onExitSaved: PropTypes.func.isRequired,
};

ChatPage.defaultProps = {
  quickReplies: defaultPrompts,
  rating: 0,
  feedback: '',
  statusMessage: '',
  isReadOnly: false,
};

export default ChatPage;

