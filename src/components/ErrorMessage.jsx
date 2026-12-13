
import { AlertCircle, RefreshCw } from 'lucide-react';

export default function ErrorMessage({ message, onRetry }) {
  return (
    <div className="error-message">
      <div className="error-icon">
        <AlertCircle size={30} />
      </div>

      <h3>Unable to get weather</h3>
      <p>{message}</p>

      {onRetry && (
        <button onClick={onRetry}>
          <RefreshCw size={16} />
          Try Again
        </button>
      )}
    </div>
  );
}
