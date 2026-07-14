export const NotificationCard = ({ notification, onMarkRead }) => (
  <article className={`cf-notification-card ${notification.read ? '' : 'unread'}`.trim()}>
    <div>
      <strong>{notification.title}</strong>
      <p>{notification.message}</p>
      {notification.createdAt && <span>{notification.createdAt}</span>}
    </div>
    {!notification.read && onMarkRead && (
      <button type="button" className="cf-link-button" onClick={() => onMarkRead(notification.id)}>
        Mark read
      </button>
    )}
  </article>
)
