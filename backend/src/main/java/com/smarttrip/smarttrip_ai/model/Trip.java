package com.smarttrip.smarttrip_ai.model;

import lombok.*;
import org.springframework.data.annotation.Id;
import org.springframework.data.annotation.CreatedDate;
import org.springframework.data.annotation.LastModifiedDate;
import org.springframework.data.mongodb.core.mapping.Document;
import org.springframework.data.mongodb.core.index.Indexed;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.List;

@Document(collection = "trips")
@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class Trip {

    @Id
    private String id;

    @Indexed
    private String userId;

    private String title;

    private String destination;

    private String description;

    private LocalDate startDate;

    private LocalDate endDate;

    private BigDecimal budget;

    private String travelStyle; // adventure, relaxation, cultural, luxury, budget, balanced

    @Builder.Default
    private int groupSize = 1;

    private List<String> interests;

    @Builder.Default
    private String status = "planning"; // planning, ongoing, completed, archived

    private String coverImage;

    @CreatedDate
    private LocalDateTime createdAt;

    @LastModifiedDate
    private LocalDateTime updatedAt;
}
