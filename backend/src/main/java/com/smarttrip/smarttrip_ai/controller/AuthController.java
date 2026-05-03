package com.smarttrip.smarttrip_ai.controller;

import com.smarttrip.smarttrip_ai.dto.request.LoginRequest;
import com.smarttrip.smarttrip_ai.dto.request.RegisterRequest;
import com.smarttrip.smarttrip_ai.dto.response.ApiResponse;
import com.smarttrip.smarttrip_ai.dto.response.AuthResponse;
import com.smarttrip.smarttrip_ai.service.AuthService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/auth")
@RequiredArgsConstructor
public class AuthController {

    private final AuthService authService;

    @PostMapping("/register")
    public ResponseEntity<ApiResponse<AuthResponse>> register(@Valid @RequestBody RegisterRequest request) {
        AuthResponse response = authService.register(request);
        return ResponseEntity.ok(ApiResponse.success("Registration successful", response));
    }

    @PostMapping("/login")
    public ResponseEntity<ApiResponse<AuthResponse>> login(@Valid @RequestBody LoginRequest request) {
        AuthResponse response = authService.login(request);
        return ResponseEntity.ok(ApiResponse.success("Login successful", response));
    }
}
