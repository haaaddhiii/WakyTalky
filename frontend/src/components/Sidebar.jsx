import Avatar from './Avatar';
import Logo from './Logo';
import { CloseIcon, MoonIcon, SearchIcon, SettingsIcon, SunIcon } from './icons';

const byNewest = (a, b) => new Date(b.lastMessageTime || 0) - new Date(a.lastMessageTime || 0);

export default function Sidebar({
  currentUser, darkMode, toggleDarkMode, onOpenSettings,
  searchInputRef, searchQuery, onSearch, searchResults, searchDone,
  startChat, contacts, selectedContact, formatTime
}) {
  const searching = searchQuery.trim().length > 0;

  return (
    <aside className="sidebar" aria-label="Chats">
      <div className="sidebar-head">
        <span className="sidebar-logo"><Logo size={30} /></span>
        <h1>Chats</h1>
        <button className="sidebar-me-phone" onClick={onOpenSettings} aria-label="Settings">
          <Avatar name={currentUser} size={44} />
        </button>
      </div>

      <label className="search">
        <SearchIcon size={16} weight={2.4} />
        <input
          ref={searchInputRef}
          type="text"
          aria-label="Find someone by username"
          placeholder="Find someone by username"
          autoComplete="off"
          autoCapitalize="none"
          spellCheck="false"
          value={searchQuery}
          onChange={(e) => onSearch(e.target.value)}
        />
        {searchQuery && (
          <button type="button" onClick={() => onSearch('')} aria-label="Clear search">
            <CloseIcon size={14} weight={2.8} />
          </button>
        )}
      </label>

      <div className="chat-list">
        {searching ? (
          <>
            {searchDone && (
              <div className="list-label" role="status">
                {searchResults.length ? 'People' : 'No one has that username'}
              </div>
            )}
            {searchResults.map((user) => (
              <button key={user.id} className="chat-row" onClick={() => startChat(user)}>
                <Avatar name={user.username} />
                <span className="chat-row-name">{user.username}</span>
                <span className="chat-row-action">Message</span>
              </button>
            ))}
          </>
        ) : contacts.length === 0 ? (
          <p className="list-empty">People you message will show up here.</p>
        ) : (
          [...contacts].sort(byNewest).map((contact) => {
            const open = selectedContact?.id === contact.id;
            return (
              <button
                key={contact.id}
                className={`chat-row ${open ? 'is-open' : ''} ${contact.unread ? 'is-unread' : ''}`}
                aria-current={open ? 'true' : undefined}
                onClick={() => startChat(contact)}
              >
                <Avatar name={contact.username} open={open} />
                <span className="chat-row-text">
                  <span className="chat-row-top">
                    <span className="chat-row-name">{contact.username}</span>
                    <span className="chat-row-time">{formatTime(contact.lastMessageTime)}</span>
                  </span>
                  <span className="chat-row-bottom">
                    <span className="chat-row-preview">
                      {contact.lastMessage
                        ? `${contact.lastFromMe ? 'You: ' : ''}${contact.lastMessage}`
                        : 'No messages yet'}
                    </span>
                    {contact.unread > 0 && (
                      <span className="unread" aria-label={`${contact.unread} unread`}>
                        {contact.unread > 99 ? '99+' : contact.unread}
                      </span>
                    )}
                  </span>
                </span>
              </button>
            );
          })
        )}
      </div>

      <div className="sidebar-me">
        <Avatar name={currentUser} size={36} />
        <span className="sidebar-me-name">{currentUser}</span>
        <button className="icon-btn" onClick={toggleDarkMode} aria-label={darkMode ? 'Switch to light mode' : 'Switch to dark mode'}>
          {darkMode ? <SunIcon size={19} weight={2} /> : <MoonIcon size={19} weight={2} />}
        </button>
        <button className="icon-btn" onClick={onOpenSettings} aria-label="Settings">
          <SettingsIcon size={19} weight={2} />
        </button>
      </div>
    </aside>
  );
}
