# RailConnect - Smart Railway Reservation System

Full-stack railway reservation system built with Spring Boot and React.

## Features
- User registration and login
- Train search by source, destination and date
- Real seat allotment with coach, seat number and berth (for example CNF/S1/1/LB)
- Separate capacity for Sleeper (72), AC 3 Tier (64) and AC 2 Tier (46)
- Waiting list management with automatic promotion on cancellation
- Live seat availability per train, date and class
- PNR status enquiry and ticket cancellation
- Booking validations: maximum 6 passengers per PNR, booking opens 60 days in advance, closes 30 minutes before departure
- Booking history with Upcoming, Cancelled and Completed tabs
- Printable e-ticket with QR code and fare breakup
- Global exception handling with proper HTTP status codes and structured JSON errors

## Tech Stack
- Backend: Java, Spring Boot, Spring Data JPA, Hibernate, REST APIs, Maven
- Frontend: React.js, JavaScript, Vite, HTML5, CSS3
- Database: PostgreSQL
- Tools: Git, GitHub, Postman, Eclipse, VS Code

## Project Structure
- backend/ - Spring Boot REST API
- frontend/ - React application
- docs/ - Requirements

## Running Locally

### Database
Create a PostgreSQL database named railconnect_db and set your password as an environment variable:

    setx DB_PASSWORD "your_password"

### Backend
    cd backend
    mvnw.cmd spring-boot:run

Backend runs on http://localhost:8080

### Frontend
    cd frontend
    npm install
    npm run dev

Frontend runs on http://localhost:5173
