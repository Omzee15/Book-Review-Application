# 📚 BookReview Application

A modern, full-stack book review application built with React, Node.js, Express, and MongoDB. Users can discover books, write reviews, and share their reading experiences.

## ✨ Features

- 🔐 **User Authentication** - Secure signup and login with JWT tokens
- 📖 **Book Management** - Add and browse books with detailed information
- ⭐ **Review System** - Rate books (1-5 stars) and write detailed reviews
- 🎨 **Beautiful UI** - Modern, responsive design with glass-morphism effects
- 📱 **Mobile Friendly** - Fully responsive design for all devices
- 🗄️ **MongoDB Integration** - Robust database with Mongoose ODM

## 🛠️ Technology Stack

### Frontend
- **React.js** - UI framework
- **Modern CSS3** - Styling with gradients and animations
- **Responsive Design** - Mobile-first approach

### Backend
- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **MongoDB** - Database
- **Mongoose** - ODM for MongoDB
- **JWT** - Authentication tokens
- **bcryptjs** - Password hashing

## 🚀 Getting Started

### Prerequisites

- Node.js (v14 or higher)
- MongoDB (Community Server)
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/Omzee15/Rishi-Proj.git
   cd book-review-app
   ```

2. **Install Backend Dependencies**
   ```bash
   cd backend
   npm install
   ```

3. **Install Frontend Dependencies**
   ```bash
   cd ../frontend
   npm install
   ```

4. **Start MongoDB**
   - Ensure MongoDB service is running on your system
   - Default connection: `mongodb://localhost:27017/bookreview`

5. **Start the Backend Server**
   ```bash
   cd backend
   npm start
   # Server runs on http://localhost:5000
   ```

6. **Start the Frontend Development Server**
   ```bash
   cd frontend
   npm start
   # App runs on http://localhost:3000
   ```

## 📁 Project Structure

```
book-review-app/
├── backend/
│   ├── models/
│   │   ├── User.js          # User model with authentication
│   │   ├── Book.js          # Book model
│   │   └── Review.js        # Review model
│   ├── routes/
│   │   ├── auth.js          # Authentication routes
│   │   ├── books.js         # Book CRUD operations
│   │   └── reviews.js       # Review management
│   ├── middleware/
│   │   └── auth.js          # JWT authentication middleware
│   ├── package.json
│   └── server.js            # Express server setup
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Signup.js     # User registration
│   │   │   ├── Login.js      # User authentication
│   │   │   ├── BookList.js   # Book library display
│   │   │   ├── BookForm.js   # Add new books
│   │   │   ├── BookDetail.js # Book details and reviews
│   │   │   └── ReviewForm.js # Add reviews
│   │   ├── App.js           # Main application component
│   │   ├── App.css          # Application styling
│   │   └── index.js         # React entry point
│   ├── public/
│   │   └── index.html       # HTML template
│   └── package.json
├── .gitignore
└── README.md
```

## 🔗 API Endpoints

### Authentication
- `POST /api/auth/signup` - User registration
- `POST /api/auth/login` - User login

### Books
- `GET /api/books` - Get all books
- `POST /api/books` - Add new book (authenticated)
- `GET /api/books/:id` - Get specific book

### Reviews
- `GET /api/reviews/book/:bookId` - Get reviews for a book
- `POST /api/reviews/book/:bookId` - Add review (authenticated)

## 🎨 UI Features

- **Glass-morphism Design** - Modern card-based layout
- **Gradient Backgrounds** - Beautiful color schemes
- **Smooth Animations** - Hover effects and transitions
- **Loading States** - User feedback during operations
- **Error Handling** - Comprehensive error messages
- **Responsive Grid** - Adaptive layouts for all screen sizes

## 🗄️ Database Schema

### User Model
```javascript
{
  username: String (unique, required),
  password: String (hashed, required),
  timestamps: true
}
```

### Book Model
```javascript
{
  title: String (required),
  author: String (required),
  description: String,
  addedBy: ObjectId (User reference),
  timestamps: true
}
```

### Review Model
```javascript
{
  book: ObjectId (Book reference),
  user: ObjectId (User reference),
  rating: Number (1-5, required),
  comment: String,
  timestamps: true
}
```

## 🔒 Security Features

- **Password Hashing** - bcryptjs with salt rounds
- **JWT Authentication** - Secure token-based auth
- **Input Validation** - Mongoose schema validation
- **Error Handling** - Comprehensive error management
- **CORS Protection** - Cross-origin request handling

## 🚀 Deployment

The application is ready for deployment on platforms like:
- **Frontend**: Vercel, Netlify, GitHub Pages
- **Backend**: Heroku, Railway, DigitalOcean
- **Database**: MongoDB Atlas (cloud)

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License.

## 👥 Authors

- **Development Team** - Full-stack implementation
- **UI/UX Design** - Modern interface design

## 🙏 Acknowledgments

- React.js community for the amazing framework
- MongoDB team for the robust database
- Express.js for the lightweight server framework
- All contributors and testers

---

**Happy Reading! 📚✨**