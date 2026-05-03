package com.smarttrip.smarttrip_ai.repository;

import com.smarttrip.smarttrip_ai.model.Itinerary;
import org.springframework.data.mongodb.repository.MongoRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface ItineraryRepository extends MongoRepository<Itinerary, String> {
    List<Itinerary> findByTripIdOrderByDayNumber(String tripId);
    void deleteByTripId(String tripId);
}
