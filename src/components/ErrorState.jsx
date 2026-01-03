export function ErrorState({ message, onRetry }) {
  return (
    <div className="bg-red-900/30 border border-red-500 p-6 rounded-2xl text-center">
      <p className="text-red-300">{message}</p>
      {onRetry && (
        <button
          onClick={onRetry}
          className="mt-4 px-4 py-2 bg-red-600 rounded-xl"
        >
          Retry
        </button>
      )}
    </div>
  );
}
