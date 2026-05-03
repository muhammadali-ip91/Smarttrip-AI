package com.smarttrip.smarttrip_ai.model;

import lombok.*;
import org.springframework.data.annotation.Id;
import org.springframework.data.annotation.CreatedDate;
import org.springframework.data.annotation.LastModifiedDate;
import org.springframework.data.mongodb.core.mapping.Document;
import org.springframework.data.mongodb.core.index.Indexed;

import java.time.LocalDateTime;

@Document(collection = "trip_collaborators")
@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class TripCollaborator {

    @Id
    private String id;

    @Indexed
    private String tripId;

    private String userId;

    private String email;

    @Builder.Default
    private String role = "editor"; // owner, editor, viewer

    private String invitationToken;

    private LocalDateTime invitationExpiry;

    private LocalDateTime acceptedAt;

    @CreatedDate
    private LocalDateTime createdAt;

    @LastModifiedDate
    private LocalDateTime updatedAt;
}
