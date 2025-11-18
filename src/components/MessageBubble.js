import PropTypes from 'prop-types';

function MessageBubble({ message, onReactionChange, disabled }) {
  const isAI = message.sender === 'ai';

  return (
    <div className={`message-bubble ${isAI ? 'ai' : 'user'}`}>
      <div className="message-meta">
        <span className="sender-label">{isAI ? 'Soul AI' : 'You'}</span>
        {message.time && <span className="message-time">{message.time}</span>}
      </div>

      {isAI ? <p>{message.text}</p> : <div className="user-message">{message.text}</div>}

      {isAI && (
        <div className="reaction-toolbar">
          <button
            className={`reaction-btn ${message.reaction === 'like' ? 'selected' : ''}`}
            onClick={() => onReactionChange(message.id, 'like')}
            disabled={disabled}
          >
            👍
          </button>
          <button
            className={`reaction-btn ${message.reaction === 'dislike' ? 'selected' : ''}`}
            onClick={() => onReactionChange(message.id, 'dislike')}
            disabled={disabled}
          >
            👎
          </button>
        </div>
      )}
    </div>
  );
}

MessageBubble.propTypes = {
  message: PropTypes.shape({
    id: PropTypes.string.isRequired,
    sender: PropTypes.string.isRequired,
    text: PropTypes.string.isRequired,
    time: PropTypes.string,
    reaction: PropTypes.string,
  }).isRequired,
  onReactionChange: PropTypes.func,
  disabled: PropTypes.bool,
};

MessageBubble.defaultProps = {
  onReactionChange: () => {},
  disabled: false,
};

export default MessageBubble;

