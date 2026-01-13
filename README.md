# Blog App API

A RESTful API for a blog application built with Node.js, Express, and MongoDB.

## 📋 Description

A blog app to deploy - A backend API that allows users to create posts, comment on posts, and like/unlike posts. Built with Express.js and MongoDB.

## 🚀 Features

- User authentication (register & login)
- Create and retrieve blog posts
- Comment on posts
- Like/Unlike posts
- MongoDB database integration

## 🛠️ Tech Stack

- **Node.js** - JavaScript runtime
- **Express.js** - Web framework
- **MongoDB** - NoSQL database
- **Mongoose** - ODM for MongoDB
- **dotenv** - Environment variable management

## 📦 Installation

1. Clone the repository
```bash
git clone <your-repo-url>
cd blogapp
```

2. Install dependencies
```bash
npm install
```

3. Create a `.env` file in the root directory and add:
```env
PORT=4000
MONGO_URL=your_mongodb_connection_string
```

4. Start the server
```bash
npm start
```

The server will start at `http://localhost:4000`

## 📚 API Endpoints

### User Routes

#### Register User
```http
POST /api/v1/register
Content-Type: application/json

{
  "username": "string",
  "email": "string",
  "password": "string"
}
```

#### Login User
```http
POST /api/v1/login
Content-Type: application/json

{
  "email": "string",
  "password": "string"
}
```

### Post Routes

#### Create Post
```http
POST /api/v1/posts/create
Content-Type: application/json

{
  "title": "string",
  "body": "string",
  "user": "userId"
}
```

#### Get All Posts
```http
GET /api/v1/posts
```

### Comment Routes

#### Create Comment
```http
POST /api/v1/comments/create
Content-Type: application/json

{
  "post": "postId",
  "user": "userId",
  "body": "string"
}
```

### Like Routes

#### Like Post
```http
POST /api/v1/likes/like
Content-Type: application/json

{
  "post": "postId",
  "user": "userId"
}
```

#### Unlike Post
```http
POST /api/v1/likes/unlike
Content-Type: application/json

{
  "post": "postId",
  "user": "userId"
}
```

## 📁 Project Structure

```
blogapp/
├── config/
│   └── db.js              # Database configuration
├── controllers/
│   ├── commentController.js
│   ├── likeController.js
│   ├── postController.js
│   └── userController.js
├── models/
│   ├── comments.models.js
│   ├── likes.models.js
│   ├── posts.models.js
│   └── users.models.js
├── routes/
│   └── blogRoutes.js      # All API routes
├── .env                   # Environment variables
├── index.js               # Entry point
└── package.json
```

## 🗃️ Database Models

### User
- username
- email
- password

### Post
- title
- body
- user (ref: User)
- likes (ref: Like)
- comments (ref: Comment)

### Comment
- post (ref: Post)
- user (ref: User)
- body

### Like
- post (ref: Post)
- user (ref: User)

## 🔧 Scripts

- `npm start` - Start the server with nodemon (auto-restart on file changes)

## 👤 Author

**Shivam**

## 📝 License

ISC

## 🤝 Contributing

Contributions, issues, and feature requests are welcome!

## ⭐ Show your support

Give a ⭐️ if this project helped you!
