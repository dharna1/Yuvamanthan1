'use client';

export default function RequestCard({ request, type, onAction, onCancel }) {
  const getStatusColor = (status) => {
    switch (status) {
      case 'Pending':
        return 'bg-yellow-100 text-yellow-800';
      case 'Accepted':
        return 'bg-green-100 text-green-800';
      case 'Declined':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  return (
    <div className="bg-white rounded-lg shadow-md p-4 hover:shadow-lg transition-shadow">
      <div className="flex items-start justify-between mb-3">
        <div className="flex-1">
          <h3 className="text-lg font-semibold text-gray-900 mb-1">
            {request.book.title}
          </h3>
          <p className="text-sm text-gray-600 mb-2">
            by {request.book.author}
          </p>
          
          {type === 'sent' && request.book.owner && (
            <p className="text-xs text-gray-500 mb-2">
              Owner: {request.book.owner.name}
            </p>
          )}
          
          {type === 'received' && request.requester && (
            <p className="text-xs text-gray-500 mb-2">
              Requested by: {request.requester.name} ({request.requester.email})
            </p>
          )}
          
          <p className="text-xs text-gray-400">
            {formatDate(request.createdAt)}
          </p>
        </div>

        <span className={`px-3 py-1 text-xs font-medium rounded-full ${getStatusColor(request.status)}`}>
          {request.status}
        </span>
      </div>

      {request.book.image && (
        <img
          src={request.book.image}
          alt={request.book.title}
          className="w-full h-32 object-cover rounded-md mb-3"
        />
      )}

      <div className="flex space-x-2">
        {type === 'received' && request.status === 'Pending' && (
          <>
            <button
              onClick={() => onAction(request.requestId, 'accept')}
              className="flex-1 bg-green-600 text-white px-3 py-2 rounded-md text-sm hover:bg-green-700 transition-colors"
            >
              Accept
            </button>
            <button
              onClick={() => onAction(request.requestId, 'decline')}
              className="flex-1 bg-red-600 text-white px-3 py-2 rounded-md text-sm hover:bg-red-700 transition-colors"
            >
              Decline
            </button>
          </>
        )}

        {type === 'sent' && request.status === 'Pending' && (
          <button
            onClick={() => onCancel(request.requestId)}
            className="w-full bg-gray-600 text-white px-3 py-2 rounded-md text-sm hover:bg-gray-700 transition-colors"
          >
            Cancel Request
          </button>
        )}

        {request.status === 'Accepted' && (
          <div className="w-full text-center text-green-600 font-medium">
            ✓ Request Accepted
          </div>
        )}

        {request.status === 'Declined' && (
          <div className="w-full text-center text-red-600 font-medium">
            ✗ Request Declined
          </div>
        )}
      </div>
    </div>
  );
}