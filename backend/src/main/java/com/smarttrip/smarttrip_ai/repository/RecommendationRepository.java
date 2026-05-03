package com.smarttrip.smarttrip_ai.repository;

import com.smarttrip.smarttrip_ai.model.Recommendation;
import org.springframework.data.mongodb.repository.MongoRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface RecommendationRepository extends MongoRepository<Recommendation, String> {
    List<Recommendation> findByTripId(String tripId);
    List<Recommendation> findByTripIdAndType(String tripId, String type);
}
