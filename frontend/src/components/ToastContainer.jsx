function ToastContainer({ toasts }) {
  return (
    <div className="toast-container">
      {toasts.map((t) => (
        <div key={t.id} className={`toast ${t.type}${t.removing ? ' removing' : ''}`}>
          {t.message}
        </div>
      ))}
    </div>
  );
}

export default ToastContainer;
