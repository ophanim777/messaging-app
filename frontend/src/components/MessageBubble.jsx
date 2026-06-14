function MessageBubble({
  message,
}) {
  return (
    <div>
      <strong>
        {message.sender.username}
      </strong>

      <p>
        {message.content}
      </p>
    </div>
  );
}

export default MessageBubble;