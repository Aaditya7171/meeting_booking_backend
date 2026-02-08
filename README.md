# Meeting Booking Backend Service

A Backend service to manage users and Meeting bookings

## Tech Stack
- Node.js
- TypeScript
- Express.js
- PostgreSQL
- Sequelize ORM

---

## Setup & Installation

### Prerequisites
- Node.js (v18+ recommended)
- PostgreSQL (v14+)
- npm

### Clone the repository
```bash
git clone <https://github.com/Aaditya7171/meeting_booking_backend>
cd meeting_booking_backend
```

### Install Dependencies
```
npm install
```

### Environment Setup
```
DB_HOST=localhost
DB_PORT=5432
DB_NAME=meeting_db
DB_USER=meeting_user
DB_PASSWORD=your_password
PORT=3000
```

### Db Setup
- Create Database:
```
CREATE DATABASE meeting_db;
```
- Create DB user and grant access:
```
CREATE USER meeting_user WITH PASSWORD 'your_password';
GRANT ALL PRIVILEGES ON DATABASE meeting_db TO meeting_user;
```
- Ensure required permissions:
``` GRANT ALL ON SCHEMA public TO meeting_user;
GRANT ALL PRIVILEGES ON ALL TABLES IN SCHEMA public TO meeting_user;
GRANT ALL PRIVILEGES ON ALL SEQUENCES IN SCHEMA public TO meeting_user;
```

- And then run the project using
``` 
npm run dev
```

## Architecture and folder structure
src/
├── config/        # Database & environment config
├── modules/
│   └── meeting/
│       ├── dto/        # Request validation schemas
│       ├── Index/      # Controllers
│       ├── module/     # Sequelize models
│       ├── routes/     # Route definitions
│       └── service/    # Business logic
└── index.ts       # App entry point

## Design principles
- Controllers: request/response handling only
- Services: business rules & validations
- Models: database schema & relations
- DTOs: input validation

## Database Design
### Users Table
- id (PK)
- name
- email (unique)
- created_at 
- updated_at

### Meetings Table
- id (PK)
- user_id (FK → users.id)
- start_time
- end_time
- created_at
- updated_at

### Constraints & Indexes
- Foreign key constraint on user_id
- Index on (user_id, start_time, end_time)

## API documentation
- Create User
```
POST /users
{
  "name": "Aditya",
  "email": "aditya@test.com"
}
```
- Get user
```
GET /users/:id
```
- Create meeting
```
POST /meetings

{
  "userId": 1,
  "startTime": "2026-02-10T10:00:00Z",
  "endTime": "2026-02-10T11:00:00Z"
}
```
- List meetings
```
Get /meeetings
```
- Get meeting
```
GET /meeting/:id
```
- Update meeting
``` PUT /meetings/:id

{
  "startTime": "2026-02-10T12:00:00Z",
  "endTime": "2026-02-10T13:00:00Z"
}
```
- Delete meeting
``` DELETE /meetings/:id ```

## Assumptions and Trade-offs
- Used Sequelize sync() for faster development

