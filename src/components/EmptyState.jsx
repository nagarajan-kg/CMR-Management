export default function EmptyState({ searchQuery }) {
  return (
    <div className="max-w-md mx-auto mt-12 text-center animate-scale-in">
      <div className="bg-white rounded-2xl p-12 shadow-lg border-2 border-dashed border-gray-200">
        <div className="flex items-center justify-center w-20 h-20 mx-auto mb-6 bg-gradient-to-br from-gray-100 to-gray-200 rounded-full">
          <svg
            className="w-10 h-10 text-gray-400"
            fill="none"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"></path>
          </svg>
        </div>
        {searchQuery ? (
          <>
            <h3 className="text-2xl font-bold text-gray-900 mb-3">
              No customers found
            </h3>
            <p className="text-gray-600">
              No customers match your search for &quot;{searchQuery}&quot;. Try a different search term.
            </p>
          </>
        ) : (
          <>
            <h3 className="text-2xl font-bold text-gray-900 mb-3">
              No customers yet
            </h3>
            <p className="text-gray-600">
              Start by adding your first customer to the CRM system.
            </p>
          </>
        )}
      </div>
    </div>
  );
}
