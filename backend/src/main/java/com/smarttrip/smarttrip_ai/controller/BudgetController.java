package com.smarttrip.smarttrip_ai.controller;

import com.smarttrip.smarttrip_ai.dto.response.ApiResponse;
import com.smarttrip.smarttrip_ai.model.Expense;
import com.smarttrip.smarttrip_ai.model.BudgetAllocation;
import com.smarttrip.smarttrip_ai.model.User;
import com.smarttrip.smarttrip_ai.repository.UserRepository;
import com.smarttrip.smarttrip_ai.service.BudgetService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.math.BigDecimal;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/budget")
@RequiredArgsConstructor
public class BudgetController {

    private final BudgetService budgetService;
    private final UserRepository userRepository;

    // Expense endpoints
    @GetMapping("/expenses/{tripId}")
    public ResponseEntity<ApiResponse<List<Expense>>> getExpenses(Authentication auth, @PathVariable String tripId) {
        String userId = getUserId(auth);
        return ResponseEntity.ok(ApiResponse.success(budgetService.getTripExpenses(tripId, userId)));
    }

    @PostMapping("/expenses")
    public ResponseEntity<ApiResponse<Expense>> createExpense(Authentication auth, @RequestBody Expense expense) {
        String userId = getUserId(auth);
        return ResponseEntity.ok(ApiResponse.success(budgetService.createExpense(expense, userId)));
    }

    @DeleteMapping("/expenses/{id}")
    public ResponseEntity<ApiResponse<Void>> deleteExpense(Authentication auth, @PathVariable String id) {
        String userId = getUserId(auth);
        budgetService.deleteExpense(id, userId);
        return ResponseEntity.ok(ApiResponse.success("Expense deleted", null));
    }

    @GetMapping("/total-spent/{tripId}")
    public ResponseEntity<ApiResponse<BigDecimal>> getTotalSpent(Authentication auth, @PathVariable String tripId) {
        String userId = getUserId(auth);
        return ResponseEntity.ok(ApiResponse.success(budgetService.getTotalSpent(tripId, userId)));
    }

    // Budget allocation endpoints
    @GetMapping("/allocations/{tripId}")
    public ResponseEntity<ApiResponse<List<BudgetAllocation>>> getAllocations(Authentication auth, @PathVariable String tripId) {
        String userId = getUserId(auth);
        return ResponseEntity.ok(ApiResponse.success(budgetService.getTripAllocations(tripId, userId)));
    }

    @PostMapping("/allocations")
    public ResponseEntity<ApiResponse<BudgetAllocation>> createAllocation(Authentication auth, @RequestBody BudgetAllocation allocation) {
        String userId = getUserId(auth);
        return ResponseEntity.ok(ApiResponse.success(budgetService.createAllocation(allocation, userId)));
    }

    @PutMapping("/allocations/{id}")
    public ResponseEntity<ApiResponse<BudgetAllocation>> updateAllocation(
            Authentication auth, @PathVariable String id, @RequestBody Map<String, BigDecimal> body) {
        String userId = getUserId(auth);
        return ResponseEntity.ok(ApiResponse.success(
            budgetService.updateAllocation(id, body.get("allocatedAmount"), userId)
        ));
    }

    private String getUserId(Authentication auth) {
        User user = userRepository.findByEmail(auth.getName())
                .orElseThrow(() -> new RuntimeException("User not found"));
        return user.getId();
    }
}
