package com.smarttrip.smarttrip_ai.model;

import lombok.*;
import org.springframework.data.annotation.Id;
import org.springframework.data.annotation.CreatedDate;
import org.springframework.data.annotation.LastModifiedDate;
import org.springframework.data.mongodb.core.mapping.Document;
import org.springframework.data.mongodb.core.index.Indexed;

import java.math.BigDecimal;
import java.time.LocalDateTime;

@Document(collection = "activities")
@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class Activity {

    @Id
    private String id;

    @Indexed
    private String itineraryId;

    private String title;

    private String description;

    private String category; // restaurant, attraction, activity, accommodation, transport

    private String location;

    private Double latitude;

    private Double longitude;

    private LocalDateTime startTime;

    private LocalDateTime endTime;

    private Integer duration; // in minutes

    private BigDecimal cost;

    private String bookingUrl;

    private String notes;

    @CreatedDate
    private LocalDateTime createdAt;

    @LastModifiedDate
    private LocalDateTime updatedAt;
}
