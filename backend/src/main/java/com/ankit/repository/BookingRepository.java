package com.ankit.repository;

import com.ankit.model.Booking;
import org.springframework.data.jpa.repository.JpaRepository;
import java.time.LocalDate;
import java.util.List;

public interface BookingRepository extends JpaRepository<Booking, Long> {
    List<Booking> findByUserId(Long userId);
    List<Booking> findByPnr(String pnr);
    List<Booking> findByTrainIdAndJourneyDateAndTravelClassAndBookingStatus(
            Long trainId, LocalDate journeyDate, String travelClass, String bookingStatus);
}