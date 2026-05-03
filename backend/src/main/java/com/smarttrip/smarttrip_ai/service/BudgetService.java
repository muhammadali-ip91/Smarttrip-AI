package com.smarttrip.smarttrip_ai.service;

import com.smarttrip.smarttrip_ai.model.Expense;
import com.smarttrip.smarttrip_ai.model.BudgetAllocation;
import com.smarttrip.smarttrip_ai.repository.ExpenseRepository;
import com.smarttrip.smarttrip_ai.repository.BudgetAllocationRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

import java.math.BigDecimal;
import java.util.List;

@Service
@RequiredArgsConstructor
public class BudgetService {

    private final ExpenseRepository expenseRepository;
    private final BudgetAllocationRepository budgetAllocationRepository;
    private final TripService tripService;

    // Expense operations
    public List<Expense> getTripExpenses(String tripId, String userId) {
        assertTripOwner(tripId, userId);
        return expenseRepository.findByTripIdOrderByDateDesc(tripId);
    }

    public Expense createExpense(Expense expense, String userId) {
        assertTripOwner(expense.getTripId(), userId);
        return expenseRepository.save(expense);
    }

    public void deleteExpense(String expenseId, String userId) {
        Expense expense = expenseRepository.findById(expenseId)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Expense not found"));
        assertTripOwner(expense.getTripId(), userId);
        expenseRepository.deleteById(expenseId);
    }

    public BigDecimal getTotalSpent(String tripId, String userId) {
        return getTripExpenses(tripId, userId).stream()
                .map(Expense::getAmount)
                .reduce(BigDecimal.ZERO, BigDecimal::add);
    }

    // Budget allocation operations
    public List<BudgetAllocation> getTripAllocations(String tripId, String userId) {
        assertTripOwner(tripId, userId);
        return budgetAllocationRepository.findByTripId(tripId);
    }

    public BudgetAllocation createAllocation(BudgetAllocation allocation, String userId) {
        assertTripOwner(allocation.getTripId(), userId);
        return budgetAllocationRepository.save(allocation);
    }

    public BudgetAllocation updateAllocation(String allocationId, BigDecimal newAmount, String userId) {
        BudgetAllocation allocation = budgetAllocationRepository.findById(allocationId)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Budget allocation not found"));
        assertTripOwner(allocation.getTripId(), userId);
        allocation.setAllocatedAmount(newAmount);
        return budgetAllocationRepository.save(allocation);
    }

    private void assertTripOwner(String tripId, String userId) {
        if (tripId == null || tripId.isBlank()) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "tripId is required");
        }
        tripService.getTripForUser(tripId, userId);
    }
}
