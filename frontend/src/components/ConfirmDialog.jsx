import Modal from './Modal';

export default function ConfirmDialog({ confirmDialog, onYes, onNo }) {
  if (!confirmDialog) return null;
  const { title, message, confirmLabel, destructive } = confirmDialog;
  return (
    <Modal className="confirm" role="alertdialog" labelledBy="confirm-title" onClose={onNo}>
      <h2 id="confirm-title">{title}</h2>
      <p>{message}</p>
      <button className={`btn ${destructive ? 'btn-danger' : 'btn-primary'}`} onClick={onYes}>
        {confirmLabel}
      </button>
      <button className="btn btn-quiet" onClick={onNo} data-autofocus>Cancel</button>
    </Modal>
  );
}
