package com.ankit.controller;

import com.ankit.model.Train;
import com.ankit.service.TrainService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/trains")
@CrossOrigin(origins = "*")
public class TrainController {

    @Autowired
    private TrainService service;

    @PostMapping
    public Train addTrain(@RequestBody Train train) {
        return service.addTrain(train);
    }

    @GetMapping
    public List<Train> getAllTrains() {
        return service.getAllTrains();
    }

    @GetMapping("/search")
    public List<Train> searchTrains(@RequestParam String source,
                                    @RequestParam String destination) {
        return service.searchTrains(source, destination);
    }

    @GetMapping("/{id}")
    public Train getTrainById(@PathVariable Long id) {
        return service.getTrainById(id);
    }

    @DeleteMapping("/{id}")
    public String deleteTrain(@PathVariable Long id) {
        service.deleteTrain(id);
        return "Train deleted successfully";
    }
}