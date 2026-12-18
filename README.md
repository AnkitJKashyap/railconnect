$readme = @'
# RailConnect - Smart Railway Reservation System

A full-stack railway reservation system built with Spring Boot and React. It handles the complete booking flow: train search, live seat availability, real seat allotment with coach and berth, waiting list management with automatic promotion, PNR enquiry, cancellation and a printable e-ticket.

## Features

### Booking
- Train search by source, destination and journey date
- Live seat availability per train, date and class
- Real seat allotment generating coach, seat number and berth, for example `CNF/S1/1/LB`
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
