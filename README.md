# KnowledgePulse LMS

KnowledgePulse LMS is now split into two standalone Node projects:

- `frontend/`: React 19 + Vite + Tailwind CSS 4
- `backend/`: Express 5 + MongoDB/Mongoose + JWT auth + Stripe Checkout

## Prerequisites

- Node.js 20+
- MongoDB running locally or a MongoDB Atlas connection string
- Stripe test keys for checkout and webhook development

## Frontend Setup

```bash
cd frontend
npm install
cp .env.example .env
npm run dev
```

Frontend runs on `http://localhost:5173`.

Set `VITE_API_URL` in `frontend/.env` if your API is not `http://localhost:5000/api`.

## Backend Setup

```bash
cd backend
npm install
cp .env.example .env
npm run seed
npm run dev
```

API runs on `http://localhost:5000/api`.

For Stripe webhooks during local development:

```bash
stripe listen --forward-to localhost:5000/api/webhooks/stripe
```

Copy the printed `whsec_...` value into `backend/.env` as `STRIPE_WEBHOOK_SECRET`.

## Demo data

The catalogue, the lesson titles and the instructors are sample content written for this demo.
The instructors are fictional; no real person or company is represented.

## Demo Accounts

| Email | Password |
|-------|----------|
| salman@knowledgepulse.com | password123 |
| student@knowledgepulse.com | password123 |
| instructor@knowledgepulse.com | password123 |

## Project Structure

```text
frontend/
  src/       React app
  public/    Static assets and deployment config

backend/
  index.js   Express entry point
  config/    Database and Stripe config
  models/    Mongoose schemas
  routes/    API routes
  controllers/
  data/      Seed data copied from frontend mocks
  scripts/   Database seed
```

## API Routes

- `POST /api/auth/register` - Register
- `POST /api/auth/login` - Login
- `GET /api/auth/me` - Current user
- `GET /api/courses?page=&limit=` - List paginated courses
- `GET /api/courses/search?q=&page=&limit=` - Search paginated courses
- `GET /api/courses/:id/learn` - Get protected lesson playback data
- `POST /api/courses` - Create course
- `PATCH /api/courses/:id` - Update course
- `DELETE /api/courses/:id` - Delete course
- `POST /api/courses/:id/sections` - Add course section
- `PATCH /api/courses/:id/sections/:sectionIndex` - Update course section
- `DELETE /api/courses/:id/sections/:sectionIndex` - Delete course section
- `POST /api/courses/:id/sections/:sectionIndex/lectures` - Add section lecture
- `PATCH /api/courses/:id/sections/:sectionIndex/lectures/:lectureIndex` - Update section lecture
- `DELETE /api/courses/:id/sections/:sectionIndex/lectures/:lectureIndex` - Delete section lecture
- `POST /api/courses/:id/sections/:sectionIndex/lectures/:lectureIndex/video` - Upload lecture video to Cloudinary
- `POST /api/enrollments` - Enroll
- `GET /api/enrollments/me` - My learnings
- `PATCH /api/enrollments/course/:courseId/complete-lesson` - Mark a lesson complete
- `POST /api/orders/checkout-session` - Create Stripe Checkout session
- `GET /api/orders/verify-session/:sessionId` - Verify payment
- `POST /api/webhooks/stripe` - Stripe webhook

Course management routes require `instructor` or `admin`. Instructors can only manage courses they own; admins can manage all courses.

## Tests

```bash
cd frontend
npm test
npm run lint
npm run build

cd ../backend
npm test
```
