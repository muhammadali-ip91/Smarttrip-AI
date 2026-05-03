package com.smarttrip.smarttrip_ai.controller;

import com.smarttrip.smarttrip_ai.dto.request.CreateTripRequest;
import com.smarttrip.smarttrip_ai.dto.response.ApiResponse;
import com.smarttrip.smarttrip_ai.model.Trip;
import com.smarttrip.smarttrip_ai.model.User;
import com.smarttrip.smarttrip_ai.repository.UserRepository;
import com.smarttrip.smarttrip_ai.service.TripService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/trips")
@RequiredArgsConstructor
public class TripController {

    private final TripService tripService;
    private final UserRepository userRepository;

    @GetMapping
    public ResponseEntity<ApiResponse<List<Trip>>> getUserTrips(Authentication auth) {
        String userId = getUserId(auth);
        return ResponseEntity.ok(ApiResponse.success(tripService.getUserTrips(userId)));
    }

    @GetMapping("/{id}")
    public ResponseEntity<ApiResponse<Trip>> getTripById(Authentication auth, @PathVariable String id) {
        String userId = getUserId(auth);
        return ResponseEntity.ok(ApiResponse.success(tripService.getTripForUser(id, userId)));
    }

    @PostMapping
    public ResponseEntity<ApiResponse<Trip>> createTrip(Authentication auth, @Valid @RequestBody CreateTripRequest request) {
        String userId = getUserId(auth);
        Trip trip = tripService.createTrip(userId, request);
        return ResponseEntity.ok(ApiResponse.success("Trip created successfully", trip));
    }

    @PutMapping("/{id}")
    public ResponseEntity<ApiResponse<Trip>> updateTrip(Authentication auth, @PathVariable String id, @RequestBody CreateTripRequest request) {
        String userId = getUserId(auth);
        tripService.getTripForUser(id, userId);
        return ResponseEntity.ok(ApiResponse.success(tripService.updateTrip(id, request)));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<ApiResponse<Void>> deleteTrip(Authentication auth, @PathVariable String id) {
        String userId = getUserId(auth);
        tripService.getTripForUser(id, userId);
        tripService.deleteTrip(id);
        return ResponseEntity.ok(ApiResponse.success("Trip deleted successfully", null));
    }

    @PostMapping("/{id}/duplicate")
    public ResponseEntity<ApiResponse<Trip>> duplicateTrip(Authentication auth, @PathVariable String id) {
        String userId = getUserId(auth);
        tripService.getTripForUser(id, userId);
        return ResponseEntity.ok(ApiResponse.success(tripService.duplicateTrip(id, userId)));
    }

    @PatchMapping("/{id}/status")
    public ResponseEntity<ApiResponse<Trip>> updateStatus(Authentication auth, @PathVariable String id, @RequestParam String status) {
        String userId = getUserId(auth);
        tripService.getTripForUser(id, userId);
        return ResponseEntity.ok(ApiResponse.success(tripService.updateTripStatus(id, status)));
    }

    private String getUserId(Authentication auth) {
        User user = userRepository.findByEmail(auth.getName())
                .orElseThrow(() -> new RuntimeException("User not found"));
        return user.getId();
    }
}
