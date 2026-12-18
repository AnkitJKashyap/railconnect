package com.ankit.controller;

import com.ankit.model.Booking;
import com.ankit.model.BookingRequest;
import com.ankit.service.BookingService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import java.time.LocalDate;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/bookings")
@CrossOrigin(origins = "*")
public class BookingController {

    @Autowired
    private BookingService service;

    @PostMapping
    public List<Booking> book(@RequestBody BookingRequest req) {
        return service.bookTicket(req);
    }

    @GetMapping("/user/{userId}")
    public List<Booking> myBookings(@PathVariable Long userId) {
        return service.getUserBookings(userId);
    }

    @GetMapping("/pnr/{pnr}")
    public List<Booking> byPnr(@PathVariable String pnr) {
        return service.getByPnr(pnr);
    }

    @PutMapping("/cancel/{id}")
    public Booking cancel(@PathVariable Long id) {
        return service.cancelTicket(id);
    }

    @PutMapping("/cancel-pnr/{pnr}")
    public List<Booking> cancelByPnr(@PathVariable String pnr) {
        return service.cancelByPnr(pnr);
    }

    @GetMapping("/availability")
    public Map<String, Object> availability(@RequestParam Long trainId,
                                            @RequestParam LocalDate date,
                                            @RequestParam String travelClass) {
        return service.getAvailability(trainId, date, travelClass);
    }
}