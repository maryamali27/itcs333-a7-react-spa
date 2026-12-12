// Loading and error indicators used while fetching data.
export function Loading({ text = 'Loading items…' }) {
  return (
    <p className="status loading" role="status" data-testid="loading">
      {text}
    </p>
  );
}

export function ErrorMessage({ message, onRetry }) {
  return (
    <div className="status error-box">
      <p role="alert">Error: {message}</p>
      {onRetry && (
        <button type="button" onClick={onRetry}>
          Try again
        </button>
      )}
    </div>
  );
}
