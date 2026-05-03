package com.smarttrip.smarttrip_ai.repository;

import com.smarttrip.smarttrip_ai.model.Activity;
import org.springframework.data.mongodb.repository.MongoRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface ActivityRepository extends MongoRepository<Activity, String> {
    List<Activity> findByItineraryId(String itineraryId);
    void deleteByItineraryId(String itineraryId);
}
