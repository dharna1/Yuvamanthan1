const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api';

class ApiService {
  constructor() {
    this.baseURL = API_BASE_URL;
  }

  getAuthToken() {
    if (typeof window !== 'undefined') {
      return localStorage.getItem('token');
    }
    return null;
  }

  setAuthToken(token) {
    if (typeof window !== 'undefined') {
      localStorage.setItem('token', token);
    }
  }

  removeAuthToken() {
    if (typeof window !== 'undefined') {
      localStorage.removeItem('token');
    }
  }

  async makeRequest(endpoint, options = {}) {
    const url = `${this.baseURL}${endpoint}`;
    const token = this.getAuthToken();

    const config = {
      headers: {
        ...(token && { Authorization: `Bearer ${token}` }),
      },
      ...options,
    };

    // Don't set Content-Type for FormData, let browser set it
    if (options.body && !(options.body instanceof FormData)) {
      config.headers['Content-Type'] = 'application/json';
      config.body = JSON.stringify(options.body);
    }

    try {
      const response = await fetch(url, config);
      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Something went wrong');
      }

      return data;
    } catch (error) {
      throw error;
    }
  }

  // Auth methods
  async register(userData, avatarFile = null) {
    const formData = new FormData();
    
    // Add user data to FormData
    Object.keys(userData).forEach(key => {
      formData.append(key, userData[key]);
    });
    
    // Add avatar file if provided
    if (avatarFile) {
      formData.append('avatar', avatarFile);
    }

    return this.makeRequest('/user/register', {
      method: 'POST',
      body: formData,
    });
  }

  async login(credentials) {
    const data = await this.makeRequest('/user/login', {
      method: 'POST',
      body: credentials,
    });
    
    if (data.token) {
      this.setAuthToken(data.token);
    }
    
    return data;
  }

  async getUserProfile() {
    return this.makeRequest('/user/profile');
  }

  async updateProfile(updateData, avatarFile = null) {
    const formData = new FormData();
    
    // Add update data to FormData
    Object.keys(updateData).forEach(key => {
      if (updateData[key] !== undefined && updateData[key] !== null) {
        formData.append(key, updateData[key]);
      }
    });
    
    // Add avatar file if provided
    if (avatarFile) {
      formData.append('avatar', avatarFile);
    }

    return this.makeRequest('/user/update-profile', {
      method: 'POST',
      body: formData,
    });
  }

  logout() {
    this.removeAuthToken();
  }

  // Book methods
  async getAllBooks() {
    return this.makeRequest('/books');
  }

  async getMyBooks() {
    return this.makeRequest('/books/my-books');
  }

  async getBookById(bookId) {
    return this.makeRequest(`/books/${bookId}`);
  }

  async postBook(bookData, imageFile = null) {
    const formData = new FormData();
    
    // Add book data to FormData
    Object.keys(bookData).forEach(key => {
      if (bookData[key] !== undefined && bookData[key] !== null) {
        formData.append(key, bookData[key]);
      }
    });
    
    // Add image file if provided
    if (imageFile) {
      formData.append('image', imageFile);
    }

    return this.makeRequest('/books', {
      method: 'POST',
      body: formData,
    });
  }

  async updateBook(bookId, bookData) {
    return this.makeRequest(`/books/${bookId}`, {
      method: 'PUT',
      body: bookData,
    });
  }

  async deleteBook(bookId) {
    return this.makeRequest(`/books/${bookId}`, {
      method: 'DELETE',
    });
  }

  // Request methods
  async requestBook(bookId) {
    return this.makeRequest(`/books/${bookId}/request`, {
      method: 'POST',
    });
  }

  async handleBookRequest(requestId, action) {
    return this.makeRequest(`/books/requests/${requestId}/${action}`, {
      method: 'PUT',
    });
  }

  async getMyRequests() {
    return this.makeRequest('/books/my-requests');
  }

  async getReceivedRequests() {
    return this.makeRequest('/books/requests-received');
  }

  async cancelRequest(requestId) {
    return this.makeRequest(`/books/requests/${requestId}`, {
      method: 'DELETE',
    });
  }

  async getBookRequests(bookId) {
    return this.makeRequest(`/books/${bookId}/requests`);
  }
}

const apiService = new ApiService();
export default apiService;