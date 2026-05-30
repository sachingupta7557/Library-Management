# Library Management System

A full-stack Library Management System built with Next.js, TypeScript, Node.js, Express, MySQL, and Sequelize. The application supports two main roles: students can browse and issue books, while admins can manage books, users, and issue records from a protected dashboard.

## Features

### Authentication and Access Control

- User registration and login with password hashing using `bcryptjs`
- JWT-based authentication stored in an HTTP-only cookie
- Protected frontend routes using React context and role checks
- Admin-only backend APIs protected with authentication and role middleware
- Logout flow that clears the auth cookie

### Student Features

- Browse all books with search, sorting, and pagination
- View book details
- Issue available books
- View personal issue history in the `My Books` section
- Return issued books
- Delete returned-book history records
- Profile page support through authenticated user data

### Admin Features

- Admin dashboard with total and available book counts
- Create, update, and delete books
- Upload book cover images through Multer and Cloudinary
- Manage books with search, sorting, pagination, and status badges
- View all users with search, sorting, and pagination
- Update user status as active or inactive
- Edit and delete users
- View all issue records with user and book details
- Mark issued books as returned
- Delete returned issue history

### Business Rules

- Students cannot issue books if their account is inactive or deleted
- Students cannot issue more than 3 active books at a time
- Students cannot issue the same book twice while it is already issued
- Books with zero quantity or unavailable status cannot be issued
- Book quantity decreases on issue and increases on return
- Admins cannot delete a book while it is currently issued
- Book quantity cannot be updated below the number of currently issued copies
- Only returned issue records can be deleted

## Tech Stack

| Layer | Technologies |
| --- | --- |
| Frontend | Next.js 16, React 19, TypeScript, Tailwind CSS |
| State and API | React Context, Axios |
| Forms and Validation | Formik, Yup, express-validator |
| Backend | Node.js, Express 5, TypeScript |
| Database | MySQL, Sequelize ORM, Sequelize CLI |
| Auth | JWT, HTTP-only cookies, bcryptjs |
| File Upload | Multer, Cloudinary |
| UI Feedback | React Toastify, React Icons, Lucide React |


## Screenshots
![image1](/assets/screenshots/SignUp.png)
![image2](/assets/screenshots/Admin.png)
![image3](/assets/screenshots/Explore%20Books.png)
![image4](/assets/screenshots/Admin%20Add%20Book.png)
![image5](/assets/screenshots/Delete%20Book.png)
![image6](/assets/screenshots/Edit%20Book.png)
![image7](/assets/screenshots/Manage%20Issues.png)
![image8](/assets/screenshots/Manage%20Users.png)
![image9](/assets/screenshots/Student%20Profile.png)
![image10](/assets/screenshots/Student%20DashBoard.png)
![image11](/assets/screenshots/Own%20Books.png)


## Project Structure

```text
Library_Management/
├── Backend/
│   └── Library-Management-Backend/
│       ├── src/
│       │   ├── config/
│       │   ├── controllers/
│       │   ├── middlewares/
│       │   ├── migrations/
│       │   ├── models/
│       │   ├── routes/
│       │   ├── seeders/
│       │   ├── utils/
│       │   ├── validators/
│       │   ├── app.ts
│       │   └── server.ts
│       └── package.json
└── Frontend/
    └── library-frontend/
        ├── src/
        │   ├── app/
        │   ├── components/
        │   ├── contexts/
        │   ├── hooks/
        │   ├── services/
        │   ├── types/
        │   └── utils/
        └── package.json
```

## Database Models

### User

Stores account and role information.

- `id`, `name`, `email`, `mobile`, `password`
- `gender`, `birthdate`, `status`, `role`
- Supports soft delete with `deleted_at`

### Book

Stores catalog information.

- `id`, `title`, `author`, `image`, `description`
- `quantity`, `status`
- Supports soft delete with `deleted_at`

### Issue

Tracks book issue and return activity.

- `id`, `bookId`, `userId`
- `issueDate`, `returnDate`, `status`
- Belongs to one user and one book
- Supports soft delete with `deleted_at`

## Getting Started

### Prerequisites

- Node.js
- npm
- MySQL
- Cloudinary account

### Backend Setup

```bash
cd Backend/Library-Management-Backend
npm install
```

Create a `.env` file:

```env
PORT=5000
DB_HOST=localhost
DB_PORT=your_db_port
DB_NAME=your_db_name
DB_USER=root
DB_PASSWORD=your_mysql_password
JWT_SECRET=your_jwt_secret
CLOUD_NAME=your_cloudinary_cloud_name
CLOUD_KEY=your_cloudinary_api_key
CLOUD_SECRET=your_cloudinary_api_secret
FRONTEND_URL=http://localhost:3000
```

Create the MySQL database, then run migrations and seeders:

```bash
npx sequelize-cli db:migrate
npx sequelize-cli db:seed:all
```

Start the backend:

```bash
npm run dev
```

The backend runs on `http://localhost:5000` by default.

### Frontend Setup

```bash
cd Frontend/library-frontend
npm install
```

Create a `.env.local` file:

```env
NEXT_PUBLIC_BACKEND_URL=http://localhost:5000
```

Start the frontend:

```bash
npm run dev
```

The frontend runs on `http://localhost:3000` by default.

## Available Scripts

### Backend

```bash
npm run dev      # Start development server with ts-node-dev
npm run build    # Compile TypeScript to dist
npm start        # Run compiled server
```

### Frontend

```bash
npm run dev      # Start Next.js development server
npm run build    # Build production app
npm start        # Start production server
npm run lint     # Run ESLint
```


