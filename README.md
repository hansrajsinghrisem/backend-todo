# Todo API Backend

Production-ready serverless Todo API built with Express.js for Vercel deployment.

## Features

- User authentication with JWT
- Email verification with OTP
- Password reset functionality
- CRUD operations for tasks
- Rate limiting
- MongoDB Atlas integration

## API Endpoints

### Authentication
- `POST /api/auth/signup` - Register new user
- `POST /api/auth/verify-otp` - Verify email with OTP
- `POST /api/auth/resend-otp` - Resend verification OTP
- `POST /api/auth/login` - Login user
- `POST /api/auth/forgot-password` - Request password reset
- `POST /api/auth/reset-password` - Reset password with OTP

### Tasks (Protected)
- `GET /api/tasks` - Get all tasks
- `POST /api/tasks` - Create new task
- `PUT /api/tasks/:id` - Update task
- `DELETE /api/tasks/:id` - Delete task

## Local Development

1. Copy `.env.example` to `.env` and fill in your values
2. Run `npm install`
3. Run `npm run dev`

## Vercel Deployment

1. Push code to GitHub
2. Import project in Vercel
3. Add environment variables in Vercel dashboard
4. Deploy

## Environment Variables

- `MONGODB_URI` - MongoDB connection string
- `JWT_SECRET` - Secret key for JWT tokens
- `SMTP_HOST` - SMTP server host
- `SMTP_PORT` - SMTP server port
- `SMTP_SECURE` - Use TLS (true/false)
- `SMTP_EMAIL` - SMTP email address
- `SMTP_PASSWORD` - SMTP password/app password
