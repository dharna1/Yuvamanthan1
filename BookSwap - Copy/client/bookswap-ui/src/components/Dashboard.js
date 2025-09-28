'use client';

import { useState, useEffect } from 'react';
import { useAuth } from '@/context/AuthContext';
import apiService from '@/lib/api';
import Header from '@/components/Header';
import BookCard from '@/components/books/BookCard';
import BookForm from '@/components/books/BookForm';
import RequestCard from '@/components/requests/RequestCard';

export default function Dashboard() {
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState('all-books');
  const [books, setBooks] = useState([]);
  const [myBooks, setMyBooks] = useState([]);
  const [myRequests, setMyRequests] = useState([]);
  const [receivedRequests, setReceivedRequests] = useState([]);
  const [loading, setLoading] = useState(false);
  const [editingBook, setEditingBook] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [message, setMessage] = useState('');

  useEffect(() => {
    if (activeTab === 'all-books') {
      fetchAllBooks();
    } else if (activeTab === 'my-books') {
      fetchMyBooks();
    } else if (activeTab === 'my-requests') {
      fetchMyRequests();
    } else if (activeTab === 'received-requests') {
      fetchReceivedRequests();
    }
  }, [activeTab]);

  const showMessage = (text, type = 'success') => {
    setMessage({ text, type });
    setTimeout(() => setMessage(''), 3000);
  };

  // Fetch functions
  const fetchAllBooks = async () => {
    setLoading(true);
    try {
      const response = await apiService.getAllBooks();
      setBooks(response.data);
    } catch (error) {
      showMessage(error.message, 'error');
    } finally {
      setLoading(false);
    }
  };

  const fetchMyBooks = async () => {
    setLoading(true);
    try {
      const response = await apiService.getMyBooks();
      setMyBooks(response.data);
    } catch (error) {
      showMessage(error.message, 'error');
    } finally {
      setLoading(false);
    }
  };

  const fetchMyRequests = async () => {
    setLoading(true);
    try {
      const response = await apiService.getMyRequests();
      setMyRequests(response.data);
    } catch (error) {
      showMessage(error.message, 'error');
    } finally {
      setLoading(false);
    }
  };

  const fetchReceivedRequests = async () => {
    setLoading(true);
    try {
      const response = await apiService.getReceivedRequests();
      setReceivedRequests(response.data);
    } catch (error) {
      showMessage(error.message, 'error');
    } finally {
      setLoading(false);
    }
  };

  // Book actions
  const handleAddBook = async (bookData) => {
    try {
      const response = await apiService.postBook(bookData);
      showMessage('Book added successfully!');
      setShowForm(false);
      if (activeTab === 'my-books') fetchMyBooks();
    } catch (error) {
      throw error;
    }
  };

  const handleEditBook = async (bookData) => {
    try {
      const response = await apiService.updateBook(editingBook._id, bookData);
      showMessage('Book updated successfully!');
      setEditingBook(null);
      setShowForm(false);
      // Refresh the appropriate list based on current tab
      if (activeTab === 'my-books') {
        fetchMyBooks();
      } else if (activeTab === 'all-books') {
        fetchAllBooks();
      }
    } catch (error) {
      throw error;
    }
  };

  const handleDeleteBook = async (bookId) => {
    if (!confirm('Are you sure you want to delete this book?')) return;
    
    try {
      await apiService.deleteBook(bookId);
      showMessage('Book deleted successfully!');
      // Refresh the appropriate list based on current tab
      if (activeTab === 'my-books') {
        fetchMyBooks();
      } else if (activeTab === 'all-books') {
        fetchAllBooks();
      }
    } catch (error) {
      showMessage(error.message, 'error');
    }
  };

  const handleRequestBook = async (bookId) => {
    try {
      await apiService.requestBook(bookId);
      showMessage('Book request sent successfully!');
    } catch (error) {
      showMessage(error.message, 'error');
    }
  };

  // Request actions
  const handleRequestAction = async (requestId, action) => {
    try {
      await apiService.handleBookRequest(requestId, action);
      showMessage(`Request ${action}ed successfully!`);
      fetchReceivedRequests();
    } catch (error) {
      showMessage(error.message, 'error');
    }
  };

  const handleCancelRequest = async (requestId) => {
    if (!confirm('Are you sure you want to cancel this request?')) return;
    
    try {
      await apiService.cancelRequest(requestId);
      showMessage('Request cancelled successfully!');
      fetchMyRequests();
    } catch (error) {
      showMessage(error.message, 'error');
    }
  };

  const renderContent = () => {
    if (activeTab === 'add-book' || showForm) {
      return (
        <BookForm
          book={editingBook}
          onSubmit={editingBook ? handleEditBook : handleAddBook}
          onCancel={() => {
            setShowForm(false);
            setEditingBook(null);
          }}
          isEditing={!!editingBook}
        />
      );
    }

    if (loading) {
      return (
        <div className="flex justify-center items-center h-64">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600"></div>
        </div>
      );
    }

    switch (activeTab) {
      case 'all-books':
        return (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {books.length === 0 ? (
              <div className="col-span-full text-center text-gray-500 py-8">
                No books available
              </div>
            ) : (
              books.map((book) => (
                <BookCard
                  key={book._id}
                  book={book}
                  onRequest={handleRequestBook}
                  onEdit={user && book.owner?._id === user._id ? (book) => {
                    setEditingBook(book);
                    setShowForm(true);
                  } : undefined}
                  onDelete={user && book.owner?._id === user._id ? handleDeleteBook : undefined}
                />
              ))
            )}
          </div>
        );

      case 'my-books':
        return (
          <div>
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-xl font-semibold">My Books</h2>
              <button
                onClick={() => setShowForm(true)}
                className="bg-indigo-600 text-white px-4 py-2 rounded-md hover:bg-indigo-700"
              >
                Add New Book
              </button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {myBooks.length === 0 ? (
                <div className="col-span-full text-center text-gray-500 py-8">
                  You haven't posted any books yet
                </div>
              ) : (
                myBooks.map((book) => (
                  <BookCard
                    key={book._id}
                    book={book}
                    onEdit={(book) => {
                      setEditingBook(book);
                      setShowForm(true);
                    }}
                    onDelete={handleDeleteBook}
                  />
                ))
              )}
            </div>
          </div>
        );

      case 'my-requests':
        return (
          <div>
            <h2 className="text-xl font-semibold mb-6">My Requests</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {myRequests.length === 0 ? (
                <div className="col-span-full text-center text-gray-500 py-8">
                  You haven't made any requests yet
                </div>
              ) : (
                myRequests.map((request) => (
                  <RequestCard
                    key={request.requestId}
                    request={request}
                    type="sent"
                    onCancel={handleCancelRequest}
                  />
                ))
              )}
            </div>
          </div>
        );

      case 'received-requests':
        return (
          <div>
            <h2 className="text-xl font-semibold mb-6">Received Requests</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {receivedRequests.length === 0 ? (
                <div className="col-span-full text-center text-gray-500 py-8">
                  No requests received yet
                </div>
              ) : (
                receivedRequests.map((request) => (
                  <RequestCard
                    key={request.requestId}
                    request={request}
                    type="received"
                    onAction={handleRequestAction}
                  />
                ))
              )}
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header activeTab={activeTab} setActiveTab={setActiveTab} />
      
      {message && (
        <div className={`mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-4`}>
          <div
            className={`p-4 rounded-md ${
              message.type === 'error'
                ? 'bg-red-100 text-red-700 border border-red-200'
                : 'bg-green-100 text-green-700 border border-green-200'
            }`}
          >
            {message.text}
          </div>
        </div>
      )}

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {renderContent()}
      </main>
    </div>
  );
}