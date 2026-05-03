package com.smarttrip.smarttrip_ai.repository;

import com.smarttrip.smarttrip_ai.model.BudgetAllocation;
import org.springframework.data.mongodb.repository.MongoRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface BudgetAllocationRepository extends MongoRepository<BudgetAllocation, String> {
    List<BudgetAllocation> findByTripId(String tripId);
}
