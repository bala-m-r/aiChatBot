import PropTypes from 'prop-types';

const labels = {
  1: 'Poor',
  2: 'Needs work',
  3: 'Okay',
  4: 'Good',
  5: 'Loved it',
};

function RatingSelector({ value, onChange, readOnly, compact }) {
  return (
    <div className={`rating-selector ${compact ? 'compact' : ''}`}>
      {[1, 2, 3, 4, 5].map((star) => (
        <button
          key={star}
          className={`star ${value >= star ? 'filled' : ''}`}
          onClick={() => !readOnly && onChange(star)}
          disabled={readOnly}
        >
          ★
        </button>
      ))}
      {!compact && <span className="rating-label">{value ? labels[value] : 'Rate the conversation'}</span>}
    </div>
  );
}

RatingSelector.propTypes = {
  value: PropTypes.number,
  onChange: PropTypes.func,
  readOnly: PropTypes.bool,
  compact: PropTypes.bool,
};

RatingSelector.defaultProps = {
  value: 0,
  onChange: () => {},
  readOnly: false,
  compact: false,
};

export default RatingSelector;

