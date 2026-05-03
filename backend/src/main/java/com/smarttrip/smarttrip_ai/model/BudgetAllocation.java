package com.smarttrip.smarttrip_ai.model;

import lombok.*;
import org.springframework.data.annotation.Id;
import org.springframework.data.annotation.CreatedDate;
import org.springframework.data.annotation.LastModifiedDate;
import org.springframework.data.mongodb.core.mapping.Document;
import org.springframework.data.mongodb.core.index.Indexed;

import java.math.BigDecimal;
import java.time.LocalDateTime;

@Document(collection = "budget_allocations")
@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class BudgetAllocation {

    @Id
    private String id;

    @Indexed
    private String tripId;

    private String category; // accommodation, food, transport, activities, shopping

    private BigDecimal allocatedAmount;

    @CreatedDate
    private LocalDateTime createdAt;

    @LastModifiedDate
    private LocalDateTime updatedAt;
}
