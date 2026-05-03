package com.smarttrip.smarttrip_ai.model;

import lombok.*;
import org.springframework.data.annotation.Id;
import org.springframework.data.annotation.CreatedDate;
import org.springframework.data.mongodb.core.mapping.Document;
import org.springframework.data.mongodb.core.index.Indexed;

import java.time.LocalDateTime;

@Document(collection = "recommendations")
@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class Recommendation {

    @Id
    private String id;

    @Indexed
    private String tripId;

    private String type; // restaurant, attraction, activity, accommodation

    private String title;

    private String description;

    private String location;

    private Double latitude;

    private Double longitude;

    private Double rating;

    private String bookingUrl;

    @Builder.Default
    private boolean addedToItinerary = false;

    @CreatedDate
    private LocalDateTime createdAt;
}
