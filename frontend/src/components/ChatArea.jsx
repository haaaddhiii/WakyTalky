import { useState } from 'react';
import Avatar from './Avatar';
import Logo from './Logo';
import { BackIcon, LockIcon, SendIcon, TrashIcon } from './icons';

const GROUP_GAP_MS = 5 * 60 * 1000;

const sameDay = (a, b) => new Date(a).toDateString() === new Date(b).toDateString();

function dayLabel(date) {
  const now = new Date();
  const yesterday = new Date(now.getFullYear(), now.getMonth(), now.getDate() - 1);
  if (sameDay(date, now)) return 'Today';
  if (sameDay(date, yesterday)) return 'Yesterday';
  const options = { weekday: 'long', month: 'long', day: 'numeric' };
  if (date.getFullYear() !== now.getFullYear()) options.year = 'numeric';
  return date.toLocaleDateString([], options);
}

// Back-to-back messages from one person read as a single group.
const joins = (a, b) =>
  !!a && !!b && a.from === b.from && sameDay(a.timestamp, b.timestamp) && b.timestamp - a.timestamp < GROUP_GAP_MS;

function receipt(msg) {
  if (msg.sending) return 'Sending';
  if (msg.read) return 'Read';
  return msg.delivered ? 'Delivered' : 'Sent';
}

function messageText(msg, mine) {
  if (msg.deleted) return mine ? 'You deleted this message' : 'This message was deleted';
  if (msg.locked) return 'This message can’t be unlocked on this device';
  return msg.text;
}

function Message({ msg, prev, next, mine, isLast, contact, picked, onPick, onDelete, onRetry }) {
  const endsGroup = !joins(msg, next);
  const quiet = msg.deleted || msg.locked;
  const canDelete = mine && !msg.deleted && !msg.sending && !msg.failed;
  const time = msg.timestamp.toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' });

  return (
    <div className={`msg ${mine ? 'is-mine' : 'is-theirs'} ${joins(prev, msg) ? '' : 'starts-group'} ${endsGroup ? 'ends-group' : ''} ${picked ? 'is-picked' : ''}`}>
      <div className="msg-row">
        {!mine && (endsGroup
          ? <Avatar name={contact.username} size={30} className="msg-avatar" />
          : <span className="msg-avatar msg-avatar-gap" />)}
        {canDelete && (
          <button className="msg-delete" onClick={() => onDelete(msg.id)} aria-label="Delete message">
            <TrashIcon size={16} /><span>Delete</span>
          </button>
        )}
        {/* On touch screens there is no hover, so tapping your own message reveals Delete. */}
        <div
          className={`bubble ${quiet ? 'is-quiet' : ''} ${msg.sending ? 'is-sending' : ''}`}
          onClick={canDelete ? onPick : undefined}
        >
          {messageText(msg, mine)}
        </div>
      </div>
      {msg.failed ? (
        <button className="msg-retry" onClick={() => onRetry(msg)}>Not sent. Try again</button>
      ) : endsGroup && (
        <div className="msg-meta">{time}{mine && isLast && !msg.deleted ? ` · ${receipt(msg)}` : ''}</div>
      )}
    </div>
  );
}

export default function ChatArea({
  selectedContact, hasContacts, onFindSomeone, onBack, messages, messagesLoading, currentUserId,
  messagesContainerRef, messagesEndRef, otherUserTyping,
  handleDeleteMessage, retryMessage, messageInput, handleTyping, sendMessage
}) {
  const [pickedId, setPickedId] = useState(null);

  if (!selectedContact) {
    return (
      <main className="chat">
        <div className="chat-empty">
          <Logo size={72} />
          <h2>{hasContacts ? 'Pick a chat' : 'Start your first chat'}</h2>
          <p>
            {hasContacts
              ? 'Open one from the list, or search for someone new.'
              : 'Search for a friend’s username. Only the two of you can read what you send.'}
          </p>
          <button className="btn btn-primary" onClick={onFindSomeone}>Find someone</button>
        </div>
      </main>
    );
  }

  const name = selectedContact.username;
  const ready = messageInput.trim().length > 0;

  return (
    <main className="chat">
      <header className="chat-head">
        <button className="chat-back" onClick={onBack} aria-label="Back to chats">
          <BackIcon size={24} weight={2.6} />
        </button>
        <Avatar name={name} size={40} open />
        <div className="chat-who">
          <h2>{name}</h2>
          <div><LockIcon size={12} weight={2.6} />End-to-end encrypted</div>
        </div>
      </header>

      <div className="thread" ref={messagesContainerRef}>
        <div className="thread-fill" />
        {messages.length === 0 && !messagesLoading && (
          <p className="thread-start">This is the start of your chat with {name}.</p>
        )}
        {messages.map((msg, i) => {
          const prev = messages[i - 1];
          return (
            <div key={msg.message_number || msg.id}>
              {(!prev || !sameDay(prev.timestamp, msg.timestamp)) && (
                <div className="day">{dayLabel(msg.timestamp)}</div>
              )}
              <Message
                msg={msg}
                prev={prev}
                next={messages[i + 1]}
                mine={msg.from === currentUserId}
                isLast={i === messages.length - 1}
                contact={selectedContact}
                picked={pickedId === msg.id}
                onPick={() => setPickedId(pickedId === msg.id ? null : msg.id)}
                onDelete={handleDeleteMessage}
                onRetry={retryMessage}
              />
            </div>
          );
        })}
        {otherUserTyping && (
          <div className="typing" role="status">
            <Avatar name={name} size={30} className="msg-avatar" />
            <span>{name} is typing…</span>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      <form className="composer" onSubmit={(e) => { e.preventDefault(); sendMessage(); }}>
        <div>
          <input
            type="text"
            aria-label="Message"
            placeholder={`Message ${name}`}
            autoComplete="off"
            value={messageInput}
            onChange={handleTyping}
          />
          <button type="submit" className={ready ? 'is-ready' : ''} aria-label="Send">
            <SendIcon size={19} weight={2.8} />
          </button>
        </div>
      </form>
    </main>
  );
}
