# Calendar Booking System Backend

A production-ready backend for a calendar meeting booking system built with Node.js, Express, and Sequelize (PostgreSQL).

## Features

- **Modular Architecture**: Clean separation of concerns (Routes → Controllers → Services → Models).
- **Database**: PostgreSQL with Sequelize ORM.
- **Validation**: Request validation using Joi.
- **Business Logic**: Critical overlap detection for meetings.
- **Security**: Basic security headers using Helmet.

## Prerequisites

- Node.js (v14+)
- PostgreSQL (running locally or remotely)

## Setup

1. **Clone the repository** (if applicable) or navigate to project folder.
2. **Install dependencies**:
   ```bash
   npm install
   ```
3. **Configure Environment**:
   - Copy `.env.sample` to `.env`.
   - Update `.env` with your database credentials.

4. **Database Setup**:
   - Ensure the database exists (e.g., `meetings` by default). 
   - Run migrations:
     ```bash
     npm run db:migrate
     ```
     *Note: The server also attempts to sync the database on startup for convenience, but migrations are preferred for production.*

## Running the Application

- **Development Mode** (with hot-reload):
  ```bash
  npm run dev
  ```
- **Production Mode**:
  ```bash
  npm start
  ```
- Server runs on `http://localhost:3000` by default.

## API Endpoints

### Users

- **Create User**
  - `POST /users`
  - Body: `{ "name": "John Doe", "email": "john@example.com" }`

- **Get User**
  - `GET /users/:id`

### Meetings

- **Create Meeting**
  - `POST /meetings`
  - Body: 
    ```json
    {
      "userId": 1,
      "title": "Team Sync",
      "description": "Weekly sync",
      "startTime": "2023-10-27T10:00:00Z",
      "endTime": "2023-10-27T11:00:00Z"
    }
    ```
  - **Validation**: Prevents overlapping meetings for the same time slot (global check, though typically should be per room/user - implemented as *global* collision for this specific task scope unless interpreted otherwise. *Correction*: The task implied general "Time slot already booked". The implementation checks for **any** meeting overlap. If it needs to be per-user, check `src/modules/meeting/service/meeting.service.js` line 8).

- **List Meetings**
  - `GET /meetings`
  - Query Params: `?userId=1&startDate=2023-10-27...`

- **Get Meeting**
  - `GET /meetings/:id`

- **Update Meeting**
  - `PUT /meetings/:id`
  - Body: `{ "startTime": "...", "endTime": "..." }`

- **Delete Meeting**
  - `DELETE /meetings/:id`

## Project Structure

```
src/
 ├── config/         # Database configuration
 ├── database/       # Migrations
 ├── middlewares/    # Error handling, Validation
 ├── modules/        # Feature modules (User, Meeting)
 │   ├── user/
 │   └── meeting/
 ├── utils/          # Helper classes (AppError)
 ├── app.js          # Express app setup
 └── server.js       # Entry point
```
