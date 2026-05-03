package com.smarttrip.smarttrip_ai.repository;

import com.smarttrip.smarttrip_ai.model.Trip;
import org.springframework.data.mongodb.repository.MongoRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface TripRepository extends MongoRepository<Trip, String> {
    List<Trip> findByUserIdOrderByCreatedAtDesc(String userId);
    List<Trip> findByStatus(String status);
}
