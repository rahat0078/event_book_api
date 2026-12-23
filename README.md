# Event Booking API

A simple REST API for creating events, viewing events,
and booking event seats.

## Technologies
- Node.js
- Express.js
- MongoDB
- Mongoose

## Installation

1. Clone the repository.
2. Install dependencies:

   npm install

3. Create a `.env` file:

   PORT=5000
   MONGODB_URI=your_mongodb_connection_string

4. Start the development server:

   npm run dev

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | /api/events | Create an event |
| GET | /api/events | Get all events |
| POST | /api/events/:id/book | Book a seat |

## Features
- Event creation with input validation.
- List all events.
- Event seat booking.
- Prevent duplicate bookings.
- Prevent booking when seats are full.
- Handle non-existing events.