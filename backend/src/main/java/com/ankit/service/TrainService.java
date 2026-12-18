package com.ankit.service;

import com.ankit.model.Train;
import com.ankit.repository.TrainRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.util.List;

@Service
public class TrainService {

    @Autowired
    private TrainRepository repo;

    public Train addTrain(Train train) {
        train.setAvailableSeats(train.getTotalSeats());
        return repo.save(train);
    }

    public List<Train> getAllTrains() {
        return repo.findAll();
    }

    public List<Train> searchTrains(String source, String destination) {
        return repo.findBySourceIgnoreCaseAndDestinationIgnoreCase(source, destination);
    }

    public Train getTrainById(Long id) {
        return repo.findById(id)
                .orElseThrow(() -> new RuntimeException("Train not found with id: " + id));
    }

    public void deleteTrain(Long id) {
        repo.deleteById(id);
    }
}