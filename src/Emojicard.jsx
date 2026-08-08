function EmojiCard({ emoji, id, handleClick }) {
  return (
    <div className="emoji-card" onClick={() => handleClick(id)}>
      {emoji}
    </div>
  );
}

export default EmojiCard;