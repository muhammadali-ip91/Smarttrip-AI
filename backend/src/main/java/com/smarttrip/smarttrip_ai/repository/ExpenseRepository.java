package com.smarttrip.smarttrip_ai.repository;

import com.smarttrip.smarttrip_ai.model.Expense;
import org.springframework.data.mongodb.repository.MongoRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface ExpenseRepository extends MongoRepository<Expense, String> {
    List<Expense> findByTripIdOrderByDateDesc(String tripId);
    List<Expense> findByTripIdAndCategory(String tripId, String category);
}
