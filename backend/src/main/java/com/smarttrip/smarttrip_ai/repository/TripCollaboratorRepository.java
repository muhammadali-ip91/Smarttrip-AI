package com.smarttrip.smarttrip_ai.repository;

import com.smarttrip.smarttrip_ai.model.TripCollaborator;
import org.springframework.data.mongodb.repository.MongoRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface TripCollaboratorRepository extends MongoRepository<TripCollaborator, String> {
    List<TripCollaborator> findByTripId(String tripId);
    List<TripCollaborator> findByUserId(String userId);
    Optional<TripCollaborator> findByInvitationToken(String invitationToken);
}
