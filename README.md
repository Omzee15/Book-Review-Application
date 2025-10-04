# BookReview Application

A modern, full-stack book review application built with React, Node.js, Express, and MongoDB. This application allows users to discover books, write comprehensive reviews, and share their reading experiences with a community of book enthusiasts.

## Features

- **User Authentication** - Secure signup and login system with JWT token-based authentication
- **Book Management** - Add new books with detailed information including title, author, and description
- **Star Rating System** - Interactive 5-star rating system for books with hover effects
- **Review System** - Write detailed reviews and rate books from 1 to 5 stars
- **Modern UI** - Clean, responsive design with glass-morphism effects and smooth animations
- **Mobile Responsive** - Fully optimized for desktop, tablet, and mobile devices
- **Real-time Updates** - Dynamic content updates without page refreshes
- **MongoDB Integration** - Robust database storage with Mongoose ODM for data modeling

## Technology Stack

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

## Getting Started

### Prerequisites

Before running this application, ensure you have the following installed on your system:

- **Node.js** (version 14.x or higher)
- **MongoDB** (Community Server or MongoDB Atlas account)
- **npm** (comes with Node.js) or **yarn** package manager
- **Git** for version control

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

4. **Configure Database**
   - Ensure MongoDB service is running on your system
   - The application connects to: `mongodb://localhost:27017/bookreview`
   - For cloud deployment, update the connection string in `backend/server.js`

5. **Start the Backend Server**
   ```bash
   cd backend
   npm start
   ```
   The server will start on http://localhost:5000

6. **Start the Frontend Development Server**
   ```bash
   cd frontend
   npm start
   ```
   The application will open in your browser at http://localhost:3000

## Project Structure

```
book-review-app/
├── backend/                          # Node.js backend server
│   ├── models/                       # Database models
│   │   ├── User.js                   # User model with authentication fields
│   │   ├── Book.js                   # Book model with title, author, description
│   │   └── Review.js                 # Review model with rating and comments
│   ├── routes/                       # API route handlers
│   │   ├── auth.js                   # Authentication endpoints (signup, login)
│   │   ├── books.js                  # Book CRUD operations
│   │   └── reviews.js                # Review management endpoints
│   ├── middleware/                   # Custom middleware functions
│   │   └── auth.js                   # JWT authentication middleware
│   ├── package.json                  # Backend dependencies and scripts
│   └── server.js                     # Express server configuration
├── frontend/                         # React frontend application
│   ├── src/                          # Source code directory
│   │   ├── components/               # React components
│   │   │   ├── App.js                # Main application component
│   │   │   ├── Signup.js             # User registration form
│   │   │   ├── Login.js              # User authentication form
│   │   │   ├── BookList.js           # Display library of books
│   │   │   ├── BookForm.js           # Form to add new books
│   │   │   ├── BookDetail.js         # Detailed book view with reviews
│   │   │   ├── ReviewForm.js         # Form to add book reviews
│   │   │   └── StarRating.js         # Interactive star rating component
│   │   ├── config/                   # Configuration files
│   │   │   └── api.js                # API endpoint configuration
│   │   ├── App.css                   # Application styling
│   │   └── index.js                  # React application entry point
│   ├── public/                       # Static files
│   │   └── index.html                # HTML template
│   └── package.json                  # Frontend dependencies and scripts
├── .gitignore                        # Git ignore rules
├── DEPLOYMENT-GUIDE.md               # Deployment instructions
└── README.md                         # Project documentation
```

## API Endpoints

### Authentication
- `POST /api/auth/signup` - Register a new user account
- `POST /api/auth/login` - Authenticate existing user and receive JWT token

### Books
- `GET /api/books` - Retrieve all books in the library
- `POST /api/books` - Add a new book (requires authentication)
- `GET /api/books/:id` - Get detailed information about a specific book

### Reviews
- `GET /api/reviews/book/:bookId` - Get all reviews for a specific book
- `POST /api/reviews/book/:bookId` - Add a new review for a book (requires authentication)

## Application Features

### User Interface
- **Clean Design** - Minimalist interface with focus on usability
- **Glass-morphism Effects** - Modern card-based layout with transparency effects
- **Gradient Backgrounds** - Smooth color transitions and visual appeal
- **Hover Animations** - Interactive elements with smooth transitions
- **Loading States** - Visual feedback during data operations
- **Error Handling** - User-friendly error messages and validation
- **Responsive Layout** - Adaptive design that works on all screen sizes

### Authentication System
- **Secure Registration** - Username and password validation
- **JWT Token Authentication** - Stateless authentication system
- **Password Security** - bcryptjs hashing with salt rounds
- **Session Management** - Automatic token refresh and logout functionality

### Star Rating System
- **Interactive Stars** - Click to rate books from 1 to 5 stars
- **Visual Feedback** - Hover effects show rating preview
- **Consistent Display** - Rating components used throughout the application
- **Average Ratings** - Calculate and display average ratings from all reviews

## Database Schema

### User Model
```javascript
{
  username: String (unique, required),
  email: String (unique, required),
  password: String (hashed with bcryptjs, required),
  createdAt: Date (automatically generated),
  updatedAt: Date (automatically generated)
}
```

### Book Model
```javascript
{
  title: String (required),
  author: String (required),
  description: String (optional),
  addedBy: ObjectId (reference to User who added the book),
  createdAt: Date (automatically generated),
  updatedAt: Date (automatically generated)
}
```

### Review Model
```javascript
{
  book: ObjectId (reference to Book being reviewed),
  user: ObjectId (reference to User who wrote the review),
  rating: Number (1-5 stars, required),
  comment: String (optional review text),
  createdAt: Date (automatically generated),
  updatedAt: Date (automatically generated)
}
```

## Security Features

- **Password Hashing** - All passwords are encrypted using bcryptjs with salt rounds for maximum security
- **JWT Authentication** - Secure token-based authentication system with expiration
- **Input Validation** - Comprehensive validation using Mongoose schema validators
- **Error Handling** - Robust error management with proper HTTP status codes
- **CORS Protection** - Cross-origin request handling for secure API access
- **Data Sanitization** - Input sanitization to prevent injection attacks

## Deployment

This application is designed to be easily deployable on various platforms:

### Frontend Deployment Options
- **Vercel** - Recommended for React applications with automatic deployments
- **Netlify** - Simple deployment with continuous integration
- **GitHub Pages** - Free hosting for static sites
- **AWS S3** - Scalable static website hosting

### Backend Deployment Options
- **Heroku** - Easy deployment with Git integration
- **Railway** - Modern deployment platform with automatic scaling
- **DigitalOcean App Platform** - Managed hosting with database options
- **AWS EC2** - Full control over server environment

### Database Options
- **MongoDB Atlas** - Cloud-hosted MongoDB with free tier available
- **Local MongoDB** - Self-hosted database for development
- **Docker MongoDB** - Containerized database deployment

## Development Workflow

### Running in Development Mode
1. Start MongoDB service on your local machine
2. Run the backend server: `cd backend && npm start`
3. Run the frontend server: `cd frontend && npm start`
4. Access the application at http://localhost:3000

### Building for Production
```bash
# Build the frontend for production
cd frontend
npm run build

# The build folder contains optimized production files
```

## Contributing

We welcome contributions to improve the BookReview application. To contribute:

1. Fork the repository on GitHub
2. Create a new feature branch (`git checkout -b feature/amazing-feature`)
3. Make your changes and test thoroughly
4. Commit your changes with descriptive messages (`git commit -m 'Add amazing feature'`)
5. Push to your branch (`git push origin feature/amazing-feature`)
6. Open a Pull Request with a detailed description of your changes

### Contribution Guidelines
- Follow existing code style and conventions
- Write clear commit messages
- Add tests for new features when applicable
- Update documentation as needed
- Ensure all tests pass before submitting

## License

This project is licensed under the MIT License. See the LICENSE file for details.

## Authors and Acknowledgments

### Development Team
- Full-stack application development and implementation
- Modern UI/UX design and user experience optimization
- Database design and API architecture

### Acknowledgments
- React.js community for providing an excellent frontend framework
- MongoDB team for the robust and scalable database solution
- Express.js for the lightweight and flexible web framework
- All contributors, testers, and users who helped improve this application

## Support

If you encounter any issues or have questions about the application:

1. Check the existing issues on GitHub
2. Create a new issue with detailed information about the problem
3. Include steps to reproduce any bugs
4. Provide information about your environment (OS, Node.js version, etc.)

## Future Enhancements

Planned features for future releases:
- Advanced search and filtering capabilities
- Book recommendation system based on ratings
- User profiles with reading statistics
- Social features like following other users
- Book categories and genre classification
- Export reviews and reading lists
- Mobile application for iOS and Android

---

For more detailed deployment instructions, see the DEPLOYMENT-GUIDE.md file included in this repository.