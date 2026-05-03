package com.smarttrip.smarttrip_ai.model;

import lombok.*;
import org.springframework.data.annotation.Id;
import org.springframework.data.annotation.CreatedDate;
import org.springframework.data.annotation.LastModifiedDate;
import org.springframework.data.mongodb.core.mapping.Document;
import org.springframework.data.mongodb.core.index.Indexed;

import java.time.LocalDateTime;
import java.util.List;

@Document(collection = "users")
@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class User {

    @Id
    private String id;

    @Indexed(unique = true)
    private String email;

    private String password;

    private String name;

    private String profileImage;

    @Builder.Default
    private String role = "user"; // user, admin

    // Travel Preferences
    private String travelStyle; // adventure, relaxation, cultural, luxury, budget

    private String budgetRange; // budget, moderate, premium, luxury

    private List<String> interests; // museums, food, hiking, etc.

    private List<String> dietaryNeeds; // vegetarian, vegan, halal, etc.

    private String mobilityNeeds; // accessibility requirements

    private String loginMethod; // email, google

    @CreatedDate
    private LocalDateTime createdAt;

    @LastModifiedDate
    private LocalDateTime updatedAt;

    private LocalDateTime lastSignedIn;
}
