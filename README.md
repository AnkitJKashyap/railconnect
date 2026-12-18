# RailConnect - Smart Railway Reservation System

A full-stack railway reservation system built with Spring Boot and React. It handles the complete booking flow: train search, live seat availability, real seat allotment with coach and berth, waiting list management with automatic promotion, PNR enquiry, cancellation and a printable e-ticket.

## Features

### Booking
- Train search by source, destination and journey date
- Live seat availability per train, date and class
- Real seat allotment generating coach, seat number and berth, for example CNF/S1/1/LB
- Separate capacity per class: Sleeper 72, AC 3 Tier 64, AC 2 Tier 46
- Waiting list when a class is full, with automatic promotion to confirmed status when a confirmed ticket is cancelled
- Multiple passengers booked under a single PNR
- PNR status enquiry
- Ticket cancellation by booking id or by PNR

### Booking Rules
- Maximum 6 passengers per PNR
- Booking opens 60 days in advance
- Booking closes 30 minutes before departure
- Past journey dates are rejected

### User
- Registration and login
- Forgot password / password reset
- Booking history with Upcoming, Cancelled and Completed tabs
- Printable e-ticket with QR code and fare breakup

### Backend
- REST APIs built with Spring Boot and Spring Data JPA
- Global exception handling returning proper HTTP status codes and structured JSON error responses
- Custom exceptions for booking and resource-not-found cases
- Database credentials read from environment variables, never hard-coded

## Tech Stack

| Layer | Technology |
| --- | --- |
| Backend | Java, Spring Boot, Spring Data JPA, Hibernate, Spring Security, Maven |
| Frontend | React.js, JavaScript, Vite, HTML5, CSS3 |
| Database | PostgreSQL |
| Tools | Git, GitHub, Postman, Eclipse IDE, Visual Studio Code |

## Project Structure


@'

## Tech Stack

| Layer | Technology |
| --- | --- |
| Backend | Java, Spring Boot, Spring Data JPA, Hibernate, Spring Security, Maven |
| Frontend | React.js, JavaScript, Vite, HTML5, CSS3 |
| Database | PostgreSQL |
| Tools | Git, GitHub, Postman, Eclipse IDE, Visual Studio Code |

## Project Structure

    railconnect/
    |-- backend/                  Spring Boot REST API
    |   src/main/java/com/ankit/
    |       |-- config/           Security configuration
    |       |-- controller/       Auth, Train and Booking controllers
    |       |-- exception/        Custom exceptions and global handler
    |       |-- model/            User, Train, Booking, BookingRequest, Passenger
    |       |-- repository/       Spring Data JPA repositories
    |       |-- service/          Auth, Train and Booking business logic
    |-- frontend/                 React application
    |   src/
    |       |-- components/       Header, Footer, SearchBox, TrainCard, AvailabilityBadge
    |       |-- pages/            Home, Login, Register, ForgotPassword, SearchResults, Booking, MyBookings
    |       |-- services/         API calls to the backend
    |-- docs/                     Requirements document

## API Endpoints

Base URL: http://localhost:8080

### Auth
| Method | Endpoint | Description |
| --- | --- | --- |
| POST | /api/auth/register | Register a new user |
| POST | /api/auth/login | Login with email and password |
| POST | /api/auth/forgot-password | Reset password |

### Trains
| Method | Endpoint | Description |
| --- | --- | --- |
| POST | /api/trains | Add a train |
| GET | /api/trains | Get all trains |
| GET | /api/trains/search | Search trains by source and destination |
| GET | /api/trains/{id} | Get train by id |
| DELETE | /api/trains/{id} | Delete a train |

### Bookings
| Method | Endpoint | Description |
| --- | --- | --- |
| POST | /api/bookings | Book a ticket |
| GET | /api/bookings/user/{userId} | Get bookings of a user |
| GET | /api/bookings/pnr/{pnr} | Get booking by PNR |
| GET | /api/bookings/availability | Live seat availability for train, date and class |
| PUT | /api/bookings/cancel/{id} | Cancel a booking by id |
| PUT | /api/bookings/cancel-pnr/{pnr} | Cancel a booking by PNR |

## Database Schema

PostgreSQL database railconnect_db with three tables. Tables are created automatically by Hibernate (ddl-auto=update).

**users**: id, name, email, password, phone, role

**trains**: id, train_number, train_name, source, destination, source_code, destination_code, distance, departure_time, arrival_time, total_seats, available_seats, fare_sleeper, fare_ac3, fare_ac2

**bookings**: id, pnr, user_id, train_id, passenger_name, passenger_age, passenger_gender, journey_date, travel_class, fare, booking_status, payment_status, payment_id, booking_time, coach, seat_number, berth, waitlist_number

## Running Locally

### Prerequisites
- JDK
- Node.js and npm
- PostgreSQL

### 1. Database
Create a PostgreSQL database named railconnect_db, then set your password as an environment variable:

    setx DB_PASSWORD "your_password"

Optional: set DB_USERNAME if your PostgreSQL username is not postgres.

### 2. Backend

    cd backend
    mvnw.cmd spring-boot:run

Backend runs on http://localhost:8080.

### 3. Frontend

    cd frontend
    npm install
    npm run dev

Frontend runs on http://localhost:5173.

## Author

Ankit Kashyap
- GitHub: https://github.com/AnkitJKashyap
- LinkedIn: https://www.linkedin.com/in/ankitjkashyap
