
import { LoaderCircle } from 'lucide-react';

export default function LoadingSpinner() {
  return (
    <div className="loading-container">
      <LoaderCircle className="loading-icon" size={42} />
      <h3>Fetching weather...</h3>
      <p>Getting the latest weather information for your city.</p>
    </div>
  );
}
