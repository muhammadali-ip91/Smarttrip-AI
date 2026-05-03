package com.smarttrip.smarttrip_ai.controller;

import com.smarttrip.smarttrip_ai.dto.response.ApiResponse;
import com.smarttrip.smarttrip_ai.service.WeatherService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDate;

@RestController
@RequestMapping("/api/weather")
@RequiredArgsConstructor
public class WeatherController {

    private final WeatherService weatherService;

    @GetMapping
    public ResponseEntity<ApiResponse<String>> getWeather(
            @RequestParam String location,
            @RequestParam(required = false) String date) {
        LocalDate weatherDate = date != null ? LocalDate.parse(date) : LocalDate.now();
        return ResponseEntity.ok(ApiResponse.success(weatherService.getWeather(location, weatherDate)));
    }

    @GetMapping("/forecast")
    public ResponseEntity<ApiResponse<String>> getForecast(@RequestParam String location) {
        return ResponseEntity.ok(ApiResponse.success(weatherService.getForecast(location)));
    }
}
