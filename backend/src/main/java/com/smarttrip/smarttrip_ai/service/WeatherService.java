package com.smarttrip.smarttrip_ai.service;

import com.smarttrip.smarttrip_ai.model.WeatherCache;
import com.smarttrip.smarttrip_ai.repository.WeatherCacheRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.core.ParameterizedTypeReference;
import org.springframework.stereotype.Service;
import org.springframework.web.reactive.function.client.WebClient;
import org.springframework.web.util.UriComponentsBuilder;

import java.net.URI;
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.List;
import java.util.Map;
import java.util.Optional;

@Service
@RequiredArgsConstructor
@Slf4j
public class WeatherService {

    private final WeatherCacheRepository weatherCacheRepository;
    private final WebClient.Builder webClientBuilder;

    @Value("${app.weather.api-key}")
    private String apiKey;

    @Value("${app.weather.base-url}")
    private String baseUrl;

    public String getWeather(String location, LocalDate date) {
        String normalizedLocation = normalizeLocation(location);

        // Check cache first
        Optional<WeatherCache> cached = weatherCacheRepository.findFirstByLocationIgnoreCaseAndDateOrderByExpiresAtDesc(normalizedLocation, date);
        if (cached.isPresent() && cached.get().getExpiresAt().isAfter(LocalDateTime.now())) {
            return cached.get().getWeatherData();
        }

        try {
            LocationCoordinates coordinates = resolveCoordinates(normalizedLocation);
            URI uri = UriComponentsBuilder.fromHttpUrl(baseUrl)
                    .path("/weather")
                    .queryParam("lat", coordinates.latitude())
                    .queryParam("lon", coordinates.longitude())
                    .queryParam("appid", apiKey)
                    .queryParam("units", "metric")
                    .queryParam("lang", "en")
                    .build(true)
                    .toUri();

            String response = webClientBuilder.build()
                    .get()
                    .uri(uri)
                    .retrieve()
                    .bodyToMono(String.class)
                    .block();

            // Cache the response
            WeatherCache cache = WeatherCache.builder()
                    .location(normalizedLocation)
                    .latitude(coordinates.latitude())
                    .longitude(coordinates.longitude())
                    .date(date)
                    .weatherData(response)
                    .expiresAt(LocalDateTime.now().plusMinutes(10))
                    .build();
            weatherCacheRepository.save(cache);

            return response;
        } catch (Exception e) {
            log.error("Weather API call failed: {}", e.getMessage());
            return "{\"temp\": 22, \"condition\": \"Unknown\", \"humidity\": 50}";
        }
    }

    public String getForecast(String location) {
        try {
            String normalizedLocation = normalizeLocation(location);
            LocationCoordinates coordinates = resolveCoordinates(normalizedLocation);
            URI uri = UriComponentsBuilder.fromHttpUrl(baseUrl)
                    .path("/forecast")
                    .queryParam("lat", coordinates.latitude())
                    .queryParam("lon", coordinates.longitude())
                    .queryParam("appid", apiKey)
                    .queryParam("units", "metric")
                    .queryParam("lang", "en")
                    .queryParam("cnt", 40)
                    .build(true)
                    .toUri();

            return webClientBuilder.build()
                    .get()
                    .uri(uri)
                    .retrieve()
                    .bodyToMono(String.class)
                    .block();
        } catch (Exception e) {
            log.error("Weather forecast API call failed: {}", e.getMessage());
            return "{}";
        }
    }

    private LocationCoordinates resolveCoordinates(String location) {
        try {
            URI uri = UriComponentsBuilder
                    .fromHttpUrl("https://api.openweathermap.org/geo/1.0/direct")
                    .queryParam("q", location)
                    .queryParam("limit", 1)
                    .queryParam("appid", apiKey)
                    .build(true)
                    .toUri();

            List<Map<String, Object>> geocodeResult = webClientBuilder.build()
                    .get()
                    .uri(uri)
                    .retrieve()
                    .bodyToMono(new ParameterizedTypeReference<List<Map<String, Object>>>() {})
                    .block();

            if (geocodeResult != null && !geocodeResult.isEmpty()) {
                Map<String, Object> result = geocodeResult.get(0);
                Double latitude = toDouble(result.get("lat"));
                Double longitude = toDouble(result.get("lon"));
                if (latitude != null && longitude != null) {
                    return new LocationCoordinates(latitude, longitude);
                }
            }
        } catch (Exception e) {
            log.warn("Geocoding failed for {}: {}", location, e.getMessage());
        }

        log.warn("Falling back to default coordinates for {}", location);
        return new LocationCoordinates(31.5204, 74.3587);
    }

    private Double toDouble(Object value) {
        if (value instanceof Number number) {
            return number.doubleValue();
        }
        try {
            return value != null ? Double.parseDouble(value.toString()) : null;
        } catch (Exception e) {
            return null;
        }
    }

    private String normalizeLocation(String location) {
        return location == null ? "" : location.trim().toLowerCase();
    }

    private record LocationCoordinates(Double latitude, Double longitude) {}
}
