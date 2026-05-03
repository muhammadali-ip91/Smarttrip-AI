package com.smarttrip.smarttrip_ai.service;

import com.smarttrip.smarttrip_ai.dto.request.CreateTripRequest;
import com.smarttrip.smarttrip_ai.model.Trip;
import com.smarttrip.smarttrip_ai.repository.TripRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

import java.util.List;

@Service
@RequiredArgsConstructor
public class TripService {

    private final TripRepository tripRepository;

    public List<Trip> getUserTrips(String userId) {
        return tripRepository.findByUserIdOrderByCreatedAtDesc(userId);
    }

    public Trip getTripById(String tripId) {
        return tripRepository.findById(tripId)
                .orElseThrow(() -> new RuntimeException("Trip not found"));
    }

    public Trip getTripForUser(String tripId, String userId) {
        Trip trip = getTripById(tripId);
        if (!trip.getUserId().equals(userId)) {
            throw new ResponseStatusException(HttpStatus.FORBIDDEN, "Access denied");
        }
        return trip;
    }

    public Trip createTrip(String userId, CreateTripRequest request) {
        Trip trip = Trip.builder()
                .userId(userId)
                .title(request.getTitle())
                .destination(request.getDestination())
                .description(request.getDescription())
                .startDate(request.getStartDate())
                .endDate(request.getEndDate())
                .budget(request.getBudget())
                .travelStyle(request.getTravelStyle())
                .groupSize(request.getGroupSize())
                .interests(request.getInterests())
                .status("planning")
                .build();

        return tripRepository.save(trip);
    }

    public Trip updateTrip(String tripId, CreateTripRequest request) {
        Trip trip = getTripById(tripId);
        if (request.getTitle() != null) trip.setTitle(request.getTitle());
        if (request.getDescription() != null) trip.setDescription(request.getDescription());
        if (request.getBudget() != null) trip.setBudget(request.getBudget());
        if (request.getTravelStyle() != null) trip.setTravelStyle(request.getTravelStyle());
        if (request.getGroupSize() > 0) trip.setGroupSize(request.getGroupSize());
        if (request.getInterests() != null) trip.setInterests(request.getInterests());
        return tripRepository.save(trip);
    }

    public void deleteTrip(String tripId) {
        tripRepository.deleteById(tripId);
    }

    public Trip duplicateTrip(String tripId, String userId) {
        Trip original = getTripById(tripId);
        Trip copy = Trip.builder()
                .userId(userId)
                .title(original.getTitle() + " (Copy)")
                .destination(original.getDestination())
                .description(original.getDescription())
                .startDate(original.getStartDate())
                .endDate(original.getEndDate())
                .budget(original.getBudget())
                .travelStyle(original.getTravelStyle())
                .groupSize(original.getGroupSize())
                .interests(original.getInterests())
                .status("planning")
                .build();
        return tripRepository.save(copy);
    }

    public Trip updateTripStatus(String tripId, String status) {
        Trip trip = getTripById(tripId);
        trip.setStatus(status);
        return tripRepository.save(trip);
    }
}
