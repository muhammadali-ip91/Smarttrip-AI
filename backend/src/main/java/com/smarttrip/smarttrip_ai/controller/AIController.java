package com.smarttrip.smarttrip_ai.controller;

import com.smarttrip.smarttrip_ai.dto.request.ChatRequest;
import com.smarttrip.smarttrip_ai.dto.response.ApiResponse;
import com.smarttrip.smarttrip_ai.model.ChatMessage;
import com.smarttrip.smarttrip_ai.model.User;
import com.smarttrip.smarttrip_ai.repository.UserRepository;
import com.smarttrip.smarttrip_ai.service.GeminiAIService;
import com.smarttrip.smarttrip_ai.service.TripService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/ai")
@RequiredArgsConstructor
public class AIController {

    private final GeminiAIService geminiAIService;
    private final UserRepository userRepository;
    private final TripService tripService;

    @PostMapping("/itinerary/generate")
    public ResponseEntity<ApiResponse<String>> generateItinerary(@RequestBody Map<String, Object> request) {
        String destination = (String) request.get("destination");
        String budget = request.get("budget") != null ? request.get("budget").toString() : null;
        String travelStyle = (String) request.get("travelStyle");
        String interests = (String) request.get("interests");
        int groupSize = request.get("groupSize") != null ? (int) request.get("groupSize") : 1;

        java.time.LocalDate startDate = java.time.LocalDate.parse((String) request.get("startDate"));
        java.time.LocalDate endDate = java.time.LocalDate.parse((String) request.get("endDate"));

        String itinerary = geminiAIService.generateItinerary(
            destination, startDate, endDate, budget, travelStyle, interests, groupSize
        );

        return ResponseEntity.ok(ApiResponse.success(itinerary));
    }

    @PostMapping("/chat")
    public ResponseEntity<ApiResponse<String>> chat(Authentication auth, @RequestBody ChatRequest request) {
        String userId = getUserId(auth);
        tripService.getTripForUser(request.getTripId(), userId);
        String response = geminiAIService.chat(request.getTripId(), userId, request.getContent());
        return ResponseEntity.ok(ApiResponse.success(response));
    }

    @GetMapping("/chat/{tripId}")
    public ResponseEntity<ApiResponse<List<ChatMessage>>> getChatHistory(Authentication auth, @PathVariable String tripId) {
        String userId = getUserId(auth);
        tripService.getTripForUser(tripId, userId);
        return ResponseEntity.ok(ApiResponse.success(geminiAIService.getChatHistory(tripId)));
    }

    @PostMapping("/recommendations")
    public ResponseEntity<ApiResponse<String>> getRecommendations(@RequestBody Map<String, String> request) {
        String destination = request.get("destination");
        String type = request.get("type");
        String recommendations = geminiAIService.generateRecommendations(destination, type);
        return ResponseEntity.ok(ApiResponse.success(recommendations));
    }

    private String getUserId(Authentication auth) {
        User user = userRepository.findByEmail(auth.getName())
                .orElseThrow(() -> new RuntimeException("User not found"));
        return user.getId();
    }
}
