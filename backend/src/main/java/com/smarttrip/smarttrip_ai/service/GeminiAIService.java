package com.smarttrip.smarttrip_ai.service;

import com.smarttrip.smarttrip_ai.model.ChatMessage;
import com.smarttrip.smarttrip_ai.repository.ChatMessageRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import org.springframework.web.reactive.function.client.WebClient;

import java.time.LocalDate;
import java.util.List;
import java.util.Map;
import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;

@Service
@RequiredArgsConstructor
@Slf4j
public class GeminiAIService {

    private final ChatMessageRepository chatMessageRepository;
    private final WebClient.Builder webClientBuilder;
    private final ObjectMapper objectMapper;

    @Value("${app.gemini.api-key}")
    private String apiKey;

    @Value("${app.gemini.base-url}")
    private String baseUrl;

    @Value("${app.gemini.model}")
    private String model;

    /**
     * Generate a personalized itinerary using Google Gemini AI
     */
    public String generateItinerary(String destination, LocalDate startDate, LocalDate endDate,
                                     String budget, String travelStyle, String interests, int groupSize) {
        long dayCount = java.time.temporal.ChronoUnit.DAYS.between(startDate, endDate) + 1;

        String prompt = String.format(
            "Generate a detailed %d-day travel itinerary for %s. " +
            "Travel Style: %s. Budget: %s. Interests: %s. Group Size: %d people. " +
            "Format the response as a beautiful Markdown text document with emojis, " +
            "bold day headings, and bullet points for activities. Include estimated costs and times. " +
            "Do NOT use JSON format.",
            dayCount, destination,
            travelStyle != null ? travelStyle : "balanced",
            budget != null ? "$" + budget : "flexible",
            interests != null ? interests : "general",
            groupSize
        );

        return callGeminiAPI(prompt);
    }

    /**
     * Send a chat message to Gemini and get a response
     */
    public String chat(String tripId, String userId, String userMessage) {
        // Save user message
        ChatMessage userMsg = ChatMessage.builder()
                .tripId(tripId)
                .userId(userId)
                .role("user")
                .content(userMessage)
                .build();
        chatMessageRepository.save(userMsg);

        // Call Gemini API
        String systemPrompt = "You are a helpful travel assistant for SmartTrip AI. " +
                "Provide concise, practical travel advice. Be friendly and knowledgeable.";
        String fullPrompt = systemPrompt + "\n\nUser: " + userMessage;

        String response = callGeminiAPI(fullPrompt);

        // Save assistant message
        ChatMessage assistantMsg = ChatMessage.builder()
                .tripId(tripId)
                .userId(userId)
                .role("assistant")
                .content(response)
                .build();
        chatMessageRepository.save(assistantMsg);

        return response;
    }

    /**
     * Generate recommendations for a destination
     */
    public String generateRecommendations(String destination, String type) {
        String prompt = String.format(
            "Suggest 5 highly-rated %ss in %s. " +
            "Format as a bulleted list with emojis, bold titles, short descriptions, and estimated costs. " +
            "Do NOT use JSON format.",
            type, destination
        );

        return callGeminiAPI(prompt);
    }

    /**
     * Get chat history for a trip
     */
    public List<ChatMessage> getChatHistory(String tripId) {
        return chatMessageRepository.findByTripIdOrderByCreatedAtAsc(tripId);
    }

    private String callGeminiAPI(String prompt) {
        try {
            String url = String.format("%s/models/%s:generateContent?key=%s", baseUrl, model, apiKey);

            Map<String, Object> requestBody = Map.of(
                "contents", List.of(
                    Map.of("parts", List.of(
                        Map.of("text", prompt)
                    ))
                )
            );

            String response = webClientBuilder.build()
                    .post()
                    .uri(url)
                    .bodyValue(requestBody)
                    .retrieve()
                    .bodyToMono(String.class)
                    .block();

            // Parse the Gemini response to extract text content
            if (response != null) {
                try {
                    JsonNode rootNode = objectMapper.readTree(response);
                    JsonNode textNode = rootNode.path("candidates").get(0)
                            .path("content").path("parts").get(0).path("text");
                    if (!textNode.isMissingNode()) {
                        return textNode.asText();
                    }
                } catch (Exception e) {
                    log.error("Failed to parse Gemini JSON: {}", e.getMessage());
                }
                return response;
            }

            return "I'm unable to generate a response right now. Please try again later.";
        } catch (Exception e) {
            log.error("Gemini API call failed: {}", e.getMessage());
            return "AI service is temporarily unavailable. Please try again later.";
        }
    }
}
