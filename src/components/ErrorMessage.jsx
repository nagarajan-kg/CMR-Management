import { useDispatch } from 'react-redux';
import { clearError, fetchCustomers } from '../store/customersSlice';

export default function ErrorMessage({ message }) {
  const dispatch = useDispatch();

  const handleRetry = () => {
    dispatch(clearError());
    dispatch(fetchCustomers());
  };

  return (
    <div className="max-w-md mx-auto mt-12 animate-scale-in">
      <div className="bg-red-50 border-2 border-red-200 rounded-2xl p-8 shadow-lg">
        <div className="flex items-center justify-center w-16 h-16 mx-auto mb-4 bg-red-100 rounded-full">
          <svg
            className="w-8 h-8 text-red-600"
            fill="none"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path>
          </svg>
        </div>
        <h3 className="text-xl font-bold text-gray-900 text-center mb-2">
          Oops! Something went wrong
        </h3>
        <p className="text-gray-600 text-center mb-6">{message}</p>
        <button
          onClick={handleRetry}
          className="w-full px-6 py-3 bg-gradient-to-r from-primary-500 to-primary-600 text-white font-semibold rounded-xl shadow-lg hover:from-primary-600 hover:to-primary-700 focus:outline-none focus:ring-4 focus:ring-primary-200 transition-all duration-300 transform hover:scale-105"
        >
          Try Again
        </button>
      </div>
    </div>
  );
}
