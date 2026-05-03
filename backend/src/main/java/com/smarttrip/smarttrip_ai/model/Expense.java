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

@Document(collection = "expenses")
@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class Expense {

    @Id
    private String id;

    @Indexed
    private String tripId;

    private String category; // accommodation, food, transport, activities, shopping, other

    private String description;

    private BigDecimal amount;

    @Builder.Default
    private String currency = "USD";

    private LocalDate date;

    private String paidBy; // user ID who paid

    @CreatedDate
    private LocalDateTime createdAt;

    @LastModifiedDate
    private LocalDateTime updatedAt;
}
