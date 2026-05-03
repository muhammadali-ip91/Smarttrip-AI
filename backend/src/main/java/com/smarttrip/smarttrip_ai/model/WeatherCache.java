package com.smarttrip.smarttrip_ai.model;

import lombok.*;
import org.springframework.data.annotation.Id;
import org.springframework.data.annotation.CreatedDate;
import org.springframework.data.mongodb.core.mapping.Document;

import java.time.LocalDate;
import java.time.LocalDateTime;

@Document(collection = "weather_cache")
@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class WeatherCache {

    @Id
    private String id;

    private String location;

    private Double latitude;

    private Double longitude;

    private LocalDate date;

    private String weatherData; // JSON string

    private LocalDateTime expiresAt;

    @CreatedDate
    private LocalDateTime createdAt;
}
