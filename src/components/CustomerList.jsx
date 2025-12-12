import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchCustomers } from '../store/customersSlice';
import SearchBar from './SearchBar';
import CustomerCard from './CustomerCard';
import LoadingSpinner from './LoadingSpinner';
import ErrorMessage from './ErrorMessage';
import EmptyState from './EmptyState';

export default function CustomerList() {
  const dispatch = useDispatch();
  const { filteredCustomers, searchQuery, loading, error } = useSelector(
    (state) => state.customers
  );

  useEffect(() => {
    dispatch(fetchCustomers());
  }, [dispatch]);

  return (
    <div className="min-h-screen bg-gray-50">

      {/* FIXED BLUE HEADER (Logo Removed) */}
      <header className="fixed top-0 left-0 right-0 bg-blue-600 shadow-md z-50 py-8 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto text-center text-white">

          <h1 className="text-3xl font-extrabold tracking-tight">
            Customer <span className="text-yellow-300">CRM</span>
          </h1>

          <p className="text-md mt-1 opacity-90">
            Manage your customer relationships with ease
          </p>

        </div>
      </header>

      {/* MAIN CONTENT AFTER FIXED HEADER */}
      <div className="pt-40 pb-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">

        {!loading && !error && <SearchBar />}

        {loading && <LoadingSpinner />}

        {error && <ErrorMessage message={error} />}

        {!loading && !error && filteredCustomers.length === 0 && (
          <EmptyState searchQuery={searchQuery} />
        )}

        {!loading && !error && filteredCustomers.length > 0 && (
          <>
            {/* RED NUMBER BADGE */}
            <div className="mb-6 text-center">
              <span className="inline-flex items-center px-4 py-2 bg-white rounded-full shadow-md text-sm font-medium text-gray-700">
                <span className="flex items-center justify-center w-6 h-6 mr-2 text-xs font-bold text-white bg-red-600 rounded-full">
                  {filteredCustomers.length}
                </span>
                {filteredCustomers.length === 1 ? 'Customer' : 'Customers'} Found
              </span>
            </div>

            {/* CUSTOMER LIST GRID */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 animate-fade-in">
              {filteredCustomers.map((customer, index) => (
                <div
                  key={customer.id}
                  className="animate-slide-up"
                  style={{ animationDelay: `${index * 50}ms` }}
                >
                  <CustomerCard customer={customer} />
                </div>
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
}
