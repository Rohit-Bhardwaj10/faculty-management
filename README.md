# Faculty Management System (MERN)

A full-stack Faculty Management System built with the MERN stack (MongoDB, Express, React, Node.js) for managing college faculty, courses, timetables, attendance, leave requests, and announcements.

## Features

- **Authentication & Authorization**
  - JWT-based authentication
  - Role-based access control (Admin, Faculty, Head)
  - Protected routes

- **Faculty Management** (Admin)
  - Create, read, update, delete faculty members
  - Assign departments and designations
  - View faculty profiles

- **Department & Course Management** (Admin)
  - Manage departments with HOD assignment
  - Create and manage courses
  - Assign faculty to courses

- **Timetable Management**
  - Create weekly timetable slots
  - View timetable by faculty
  - Admin can manage all slots

- **Attendance Tracking** (Faculty)
  - Mark attendance for classes
  - View attendance records
  - Date-based attendance tracking

- **Leave Management**
  - Faculty can apply for leave
  - Admin can approve/reject leave requests
  - View leave history

- **Announcements**
  - Admin can post announcements
  - All users can view announcements

- **Reports & Exports**
  - Export faculty list to CSV
  - Export attendance records to CSV

## Tech Stack

- **Frontend:** React, React Router, Tailwind CSS, Axios
- **Backend:** Node.js, Express.js
- **Database:** MongoDB with Mongoose
- **Authentication:** JWT (JSON Web Tokens)
- **Validation:** Joi

## Prerequisites

- Node.js (v14 or higher)
- MongoDB (local or MongoDB Atlas)
- npm or yarn

## Setup Instructions

### 1. Clone the Repository

```bash
git clone <repository-url>
cd vibe-code101
```

### 2. Backend Setup

```bash
cd server
npm install
```

Create a `.env` file in the `server` directory:

```env
MONGO_URI=mongodb://localhost:27017/faculty-management
JWT_SECRET=your-secret-key-change-in-production
PORT=5000
NODE_ENV=development
```

For MongoDB Atlas, use:
```env
MONGO_URI=mongodb+srv://username:password@cluster.mongodb.net/faculty-management
```

### 3. Frontend Setup

```bash
cd client
npm install
```

Create a `.env` file in the `client` directory:

```env
VITE_API_URL=http://localhost:5000/api
```

### 4. Seed Database (Optional)

To populate the database with sample data:

```bash
cd server
node scripts/seed.js
```

This creates:
- Admin user: `admin@example.com` / `admin123`
- Faculty user: `faculty@example.com` / `faculty123`
- Sample departments and courses

### 5. Run the Application

**Backend:**
```bash
cd server
npm run dev
```

The server will run on `http://localhost:5000`

**Frontend:**
```bash
cd client
npm run dev
```

The client will run on `http://localhost:5173` (Vite default)

## Default Login Credentials

After running the seed script:

- **Admin:**
  - Email: `admin@example.com`
  - Password: `admin123`

- **Faculty:**
  - Email: `faculty@example.com`
  - Password: `faculty123`

## Project Structure

```
vibe-code101/
├── client/                 # React frontend
│   ├── src/
│   │   ├── components/    # Reusable components
│   │   ├── pages/         # Page components
│   │   ├── context/       # React context (Auth)
│   │   ├── services/      # API service
│   │   └── App.jsx        # Main app component
│   └── package.json
│
├── server/                 # Express backend
│   ├── src/
│   │   ├── config/        # Database config
│   │   ├── controllers/   # Route controllers
│   │   ├── middleware/    # Auth & error handlers
│   │   ├── models/        # Mongoose models
│   │   ├── routes/        # API routes
│   │   ├── utils/         # Utilities
│   │   └── server.js      # Server entry point
│   ├── scripts/           # Seed script
│   └── package.json
│
└── README.md
```

## API Endpoints

### Authentication
- `POST /api/auth/login` - Login
- `POST /api/auth/register` - Register (Admin only)

### Users
- `GET /api/users` - List users (Admin)
- `GET /api/users/:id` - Get user
- `POST /api/users` - Create user (Admin)
- `PUT /api/users/:id` - Update user
- `DELETE /api/users/:id` - Delete user (Admin)

### Departments
- `GET /api/departments` - List departments
- `POST /api/departments` - Create department (Admin)
- `PUT /api/departments/:id` - Update department (Admin)
- `DELETE /api/departments/:id` - Delete department (Admin)

### Courses
- `GET /api/courses` - List courses
- `POST /api/courses` - Create course (Admin)
- `PUT /api/courses/:id` - Update course (Admin)
- `DELETE /api/courses/:id` - Delete course (Admin)
- `POST /api/courses/:id/assign` - Assign faculty (Admin)

### Timetable (Slots)
- `GET /api/slots` - List slots (with ?faculty=id filter)
- `POST /api/slots` - Create slot (Admin)
- `PUT /api/slots/:id` - Update slot (Admin)
- `DELETE /api/slots/:id` - Delete slot (Admin)

### Attendance
- `GET /api/attendance` - Get attendance records
- `POST /api/attendance` - Mark attendance
- `PUT /api/attendance/:id` - Update attendance

### Leaves
- `GET /api/leaves` - List leaves
- `POST /api/leaves` - Apply for leave
- `PUT /api/leaves/:id` - Update leave status (Admin)

### Announcements
- `GET /api/announcements` - List announcements
- `POST /api/announcements` - Create announcement (Admin)
- `DELETE /api/announcements/:id` - Delete announcement (Admin)

### Reports
- `GET /api/reports/faculty` - Export faculty CSV (Admin)
- `GET /api/reports/attendance` - Export attendance CSV (Admin)

## Development

### Backend Scripts
- `npm run dev` - Start development server with nodemon
- `npm start` - Start production server
- `npm run lint` - Run ESLint

### Frontend Scripts
- `npm run dev` - Start Vite dev server
- `npm run build` - Build for production
- `npm run preview` - Preview production build

## Security Notes

- Passwords are hashed using bcrypt
- JWT tokens are used for authentication
- Role-based access control on routes
- Environment variables for sensitive data
- CORS configured for frontend-backend communication

## Deployment

### Backend (Heroku/Railway/Render)
1. Set environment variables in your hosting platform
2. Ensure MongoDB Atlas connection string is set
3. Deploy the server folder

### Frontend (Vercel/Netlify)
1. Set `VITE_API_URL` to your backend URL
2. Build and deploy the client folder

## License

This project is open source and available under the MIT License.

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

