package com.ankit.service;

import com.ankit.exception.BookingException;
import com.ankit.exception.ResourceNotFoundException;
import com.ankit.model.*;
import com.ankit.repository.*;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.HashMap;
import java.util.HashSet;
import java.util.List;
import java.util.Map;
import java.util.Random;
import java.util.Set;

@Service
public class BookingService {

    @Autowired
    private BookingRepository bookingRepo;

    @Autowired
    private UserRepository userRepo;

    @Autowired
    private TrainRepository trainRepo;

    private int capacityOf(String travelClass) {
        if (travelClass.equals("AC2")) return 46;
        if (travelClass.equals("AC3")) return 64;
        return 72;
    }

    private String coachOf(String travelClass) {
        if (travelClass.equals("AC2")) return "A1";
        if (travelClass.equals("AC3")) return "B1";
        return "S1";
    }

    private String berthOf(int seatNumber) {
        String[] berths = {"LB", "MB", "UB", "LB", "MB", "UB", "SL", "SU"};
        return berths[(seatNumber - 1) % 8];
    }

    public List<Booking> bookTicket(BookingRequest req) {
        User user = userRepo.findById(req.getUserId())
                .orElseThrow(() -> new ResourceNotFoundException("User not found"));

        Train train = trainRepo.findById(req.getTrainId())
                .orElseThrow(() -> new ResourceNotFoundException("Train not found"));

        int count = req.getPassengers().size();
        if (count < 1 || count > 6) {
            throw new BookingException("1 to 6 passengers allowed");
        }

        for (Passenger p : req.getPassengers()) {
            if (p.getName() == null || p.getName().trim().isEmpty()) {
                throw new BookingException("Passenger name is required");
            }
            if (p.getAge() < 1 || p.getAge() > 120) {
                throw new BookingException("Enter correct age for " + p.getName());
            }
        }

        LocalDateTime journeyTime =
                LocalDateTime.of(req.getJourneyDate(), train.getDepartureTime());
        if (journeyTime.minusMinutes(30).isBefore(LocalDateTime.now())) {
            throw new BookingException("Booking closed for this train");
        }
        if (req.getJourneyDate().isAfter(LocalDate.now().plusDays(60))) {
            throw new BookingException("Booking opens only 60 days in advance");
        }

        double fare;
        if (req.getTravelClass().equals("AC2")) {
            fare = train.getFareAc2();
        } else if (req.getTravelClass().equals("AC3")) {
            fare = train.getFareAc3();
        } else {
            fare = train.getFareSleeper();
        }

        List<Booking> confirmed = bookingRepo
                .findByTrainIdAndJourneyDateAndTravelClassAndBookingStatus(
                        train.getId(), req.getJourneyDate(), req.getTravelClass(), "CONFIRMED");
        Set<Integer> takenSeats = new HashSet<>();
        for (Booking b : confirmed) {
            if (b.getSeatNumber() != null) takenSeats.add(b.getSeatNumber());
        }

        int waitingCount = bookingRepo
                .findByTrainIdAndJourneyDateAndTravelClassAndBookingStatus(
                        train.getId(), req.getJourneyDate(), req.getTravelClass(), "WAITING")
                .size();

        String pnr = generatePnr();
        List<Booking> bookings = new ArrayList<>();
        int confirmedNow = 0;

        for (Passenger p : req.getPassengers()) {
            Booking booking = new Booking();
            booking.setPnr(pnr);
            booking.setUser(user);
            booking.setTrain(train);
            booking.setPassengerName(p.getName());
            booking.setPassengerAge(p.getAge());
            booking.setPassengerGender(p.getGender());
            booking.setJourneyDate(req.getJourneyDate());
            booking.setTravelClass(req.getTravelClass());
            booking.setFare(fare);
            booking.setPaymentStatus("PENDING");
            booking.setBookingTime(LocalDateTime.now());

            int freeSeat = -1;
            for (int seat = 1; seat <= capacityOf(req.getTravelClass()); seat++) {
                if (!takenSeats.contains(seat)) { freeSeat = seat; break; }
            }

            if (freeSeat != -1) {
                takenSeats.add(freeSeat);
                booking.setBookingStatus("CONFIRMED");
                booking.setCoach(coachOf(req.getTravelClass()));
                booking.setSeatNumber(freeSeat);
                booking.setBerth(berthOf(freeSeat));
                confirmedNow++;
            } else {
                waitingCount++;
                booking.setBookingStatus("WAITING");
                booking.setWaitlistNumber(waitingCount);
            }

            bookings.add(bookingRepo.save(booking));
        }

        train.setAvailableSeats(Math.max(0, train.getAvailableSeats() - confirmedNow));
        trainRepo.save(train);

        return bookings;
    }

    public List<Booking> getUserBookings(Long userId) {
        return bookingRepo.findByUserId(userId);
    }

    public List<Booking> getByPnr(String pnr) {
        List<Booking> bookings = bookingRepo.findByPnr(pnr);
        if (bookings.isEmpty()) {
            throw new ResourceNotFoundException("PNR not found");
        }
        return bookings;
    }

    public Booking cancelTicket(Long bookingId) {
        Booking booking = bookingRepo.findById(bookingId)
                .orElseThrow(() -> new ResourceNotFoundException("Booking not found"));

        if (booking.getBookingStatus().equals("CANCELLED")) {
            throw new BookingException("Ticket already cancelled");
        }

        boolean wasConfirmed = booking.getBookingStatus().equals("CONFIRMED");
        String freedCoach = booking.getCoach();
        Integer freedSeat = booking.getSeatNumber();
        String freedBerth = booking.getBerth();

        booking.setBookingStatus("CANCELLED");
        booking.setCoach(null);
        booking.setSeatNumber(null);
        booking.setBerth(null);
        booking.setWaitlistNumber(null);
        Booking saved = bookingRepo.save(booking);

        if (wasConfirmed) {
            Train train = booking.getTrain();
            train.setAvailableSeats(train.getAvailableSeats() + 1);
            trainRepo.save(train);

            List<Booking> waiting = bookingRepo
                    .findByTrainIdAndJourneyDateAndTravelClassAndBookingStatus(
                            train.getId(), booking.getJourneyDate(),
                            booking.getTravelClass(), "WAITING");
            waiting.sort((a, b) -> a.getWaitlistNumber().compareTo(b.getWaitlistNumber()));

            if (!waiting.isEmpty()) {
                Booking first = waiting.get(0);
                first.setBookingStatus("CONFIRMED");
                first.setCoach(freedCoach);
                first.setSeatNumber(freedSeat);
                first.setBerth(freedBerth);
                first.setWaitlistNumber(null);
                bookingRepo.save(first);

                for (int i = 1; i < waiting.size(); i++) {
                    waiting.get(i).setWaitlistNumber(i);
                    bookingRepo.save(waiting.get(i));
                }
            }
        }

        return saved;
    }

    public List<Booking> cancelByPnr(String pnr) {
        List<Booking> bookings = getByPnr(pnr);
        List<Booking> cancelled = new ArrayList<>();
        for (Booking b : bookings) {
            if (!b.getBookingStatus().equals("CANCELLED")) {
                cancelled.add(cancelTicket(b.getId()));
            }
        }
        if (cancelled.isEmpty()) {
            throw new BookingException("Ticket already cancelled");
        }
        return cancelled;
    }

    public Map<String, Object> getAvailability(Long trainId, LocalDate date, String travelClass) {
        int confirmed = bookingRepo
                .findByTrainIdAndJourneyDateAndTravelClassAndBookingStatus(
                        trainId, date, travelClass, "CONFIRMED").size();
        int waiting = bookingRepo
                .findByTrainIdAndJourneyDateAndTravelClassAndBookingStatus(
                        trainId, date, travelClass, "WAITING").size();
        int available = Math.max(0, capacityOf(travelClass) - confirmed);

        Map<String, Object> result = new HashMap<>();
        result.put("availableSeats", available);
        result.put("waitingList", waiting);
        result.put("status", available > 0 ? "AVAILABLE " + available : "WL/" + (waiting + 1));
        return result;
    }

    private String generatePnr() {
        Random random = new Random();
        String pnr;
        do {
            pnr = String.valueOf(1000000000L + (long) (random.nextDouble() * 9000000000L));
        } while (!bookingRepo.findByPnr(pnr).isEmpty());
        return pnr;
    }
}