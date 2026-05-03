package com.smarttrip.smarttrip_ai.repository;

import com.smarttrip.smarttrip_ai.model.WeatherCache;
import org.springframework.data.mongodb.repository.MongoRepository;
import org.springframework.stereotype.Repository;

import java.time.LocalDate;
import java.util.Optional;

@Repository
public interface WeatherCacheRepository extends MongoRepository<WeatherCache, String> {
    Optional<WeatherCache> findFirstByLocationIgnoreCaseAndDateOrderByExpiresAtDesc(String location, LocalDate date);
}
