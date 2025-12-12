export default function CustomerCard({ customer }) {
  const statusColors = {
    active: "bg-green-100 text-green-800 border-green-200",
    inactive: "bg-gray-100 text-gray-800 border-gray-200",
    lead: "bg-blue-100 text-blue-800 border-blue-200",
  };

  const getInitials = (name) => {
    return name
      .split(" ")
      .map((n) => n[0])
      .join("")
      .toUpperCase()
      .slice(0, 2);
  };

  const getAvatarColor = (name) => {
    const colors = [
      "bg-gradient-to-br from-blue-400 to-blue-600",
      "bg-gradient-to-br from-green-400 to-green-600",
      "bg-gradient-to-br from-orange-400 to-orange-600",
      "bg-gradient-to-br from-pink-400 to-pink-600",
      "bg-gradient-to-br from-cyan-400 to-cyan-600",
    ];
    const index = name.charCodeAt(0) % colors.length;
    return colors[index];
  };

  return (
    <div className="bg-white rounded-2xl shadow-md hover:shadow-2xl transition-all duration-300 overflow-hidden card-hover border border-gray-100">
      <div className="p-6">
        <div className="flex items-start justify-between mb-4">
          <div className="flex items-center space-x-4">
            <div
              className={`w-14 h-14 rounded-xl ${getAvatarColor(
                customer.name
              )} flex items-center justify-center text-white font-bold text-lg shadow-lg`}
            >
              {getInitials(customer.name)}
            </div>
            <div>
              <h3 className="text-xl font-bold text-gray-900 mb-1">
                {customer.name}
              </h3>
              <span
                className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold border ${
                  statusColors[customer.status]
                }`}
              >
                {customer.status.charAt(0).toUpperCase() +
                  customer.status.slice(1)}
              </span>
            </div>
          </div>
        </div>

        <div className="space-y-3">
          <div className="flex items-center text-gray-600 group">
            <svg
              className="w-5 h-5 mr-3 text-gray-400 group-hover:text-primary-500 transition-colors"
              fill="none"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path>
            </svg>
            <span className="text-sm group-hover:text-primary-600 transition-colors">
              {customer.email}
            </span>
          </div>

          <div className="flex items-center text-gray-600 group">
            <svg
              className="w-5 h-5 mr-3 text-gray-400 group-hover:text-primary-500 transition-colors"
              fill="none"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"></path>
            </svg>
            <span className="text-sm group-hover:text-primary-600 transition-colors">
              {customer.phone}
            </span>
          </div>

          {customer.company && (
            <div className="flex items-center text-gray-600 group">
              <svg
                className="w-5 h-5 mr-3 text-gray-400 group-hover:text-primary-500 transition-colors"
                fill="none"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"></path>
              </svg>
              <span className="text-sm font-medium text-gray-700 group-hover:text-primary-600 transition-colors">
                {customer.company}
              </span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
