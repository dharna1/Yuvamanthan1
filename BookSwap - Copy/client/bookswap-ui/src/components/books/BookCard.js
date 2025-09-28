'use client';

import { useAuth } from '@/context/AuthContext';

export default function BookCard({ book, onRequest, onEdit, onDelete, showActions = true }) {
  const { user } = useAuth();
  
  const isOwner = user && book.owner?._id === user._id;
  
  const getConditionColor = (condition) => {
    switch (condition) {
      case 'New':
        return 'bg-green-100 text-green-800';
      case 'Like New':
        return 'bg-blue-100 text-blue-800';
      case 'Very Good':
        return 'bg-yellow-100 text-yellow-800';
      case 'Good':
        return 'bg-orange-100 text-orange-800';
      case 'Acceptable':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow">
      {book.image && (
        <img
          src={book.image}
          alt={book.title}
          className="w-full h-48 object-cover"
        />
      )}
      
      <div className="p-4">
        <div className="flex items-start justify-between mb-2">
          <h3 className="text-lg font-semibold text-gray-900 truncate">
            {book.title}
          </h3>
          <span className={`px-2 py-1 text-xs font-medium rounded-full ${getConditionColor(book.condition)}`}>
            {book.condition}
          </span>
        </div>
        
        <p className="text-sm text-gray-600 mb-2">by {book.author}</p>
        
        {book.owner && (
          <p className="text-xs text-gray-500 mb-3">
            Owner: {book.owner.name}
          </p>
        )}
        
        {book.totalRequests > 0 && (
          <p className="text-xs text-blue-600 mb-3">
            {book.totalRequests} request{book.totalRequests > 1 ? 's' : ''}
          </p>
        )}

        {showActions && (
          <div className="flex space-x-2">
            {isOwner ? (
              <>
                {onEdit && (
                  <button
                    onClick={() => onEdit(book)}
                    className="flex-1 bg-blue-600 text-white px-3 py-2 rounded-md text-sm hover:bg-blue-700 transition-colors"
                  >
                    Edit
                  </button>
                )}
                {onDelete && (
                  <button
                    onClick={() => onDelete(book._id)}
                    className="flex-1 bg-red-600 text-white px-3 py-2 rounded-md text-sm hover:bg-red-700 transition-colors"
                  >
                    Delete
                  </button>
                )}
              </>
            ) : (
              onRequest && (
                <button
                  onClick={() => onRequest(book._id)}
                  className="w-full bg-indigo-600 text-white px-3 py-2 rounded-md text-sm hover:bg-indigo-700 transition-colors"
                >
                  Request Book
                </button>
              )
            )}
          </div>
        )}
      </div>
    </div>
  );
}