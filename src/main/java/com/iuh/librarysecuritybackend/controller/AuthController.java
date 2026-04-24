package com.iuh.librarysecuritybackend.controller;

import com.iuh.librarysecuritybackend.dto.LoginRequest;
import com.iuh.librarysecuritybackend.dto.LoginResponse;
import com.iuh.librarysecuritybackend.service.AuthService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/auth")
@CrossOrigin(origins = "http://localhost:5175")
public class AuthController {

    private final AuthService authService;

    public AuthController(AuthService authService) {
        this.authService = authService;
    }

    @PostMapping("/login")
    public ResponseEntity<LoginResponse> login(@RequestBody LoginRequest request) {
        return ResponseEntity.ok(authService.login(request));
    }
}