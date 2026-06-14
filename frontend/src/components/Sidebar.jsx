function Sidebar({
  conversations,
  setSelectedConversation,
}) {
  return (
    <div className="sidebar">
      {conversations.map(
        (conversation) => (
          <div
            key={conversation.id}
            onClick={() =>
              setSelectedConversation(
                conversation
              )
            }
          >
            Chat #
            {conversation.id}
          </div>
        )
      )}
    </div>
  );
}

export default Sidebar;