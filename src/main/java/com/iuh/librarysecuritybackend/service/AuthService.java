package com.iuh.librarysecuritybackend.service;

import com.iuh.librarysecuritybackend.dto.LoginRequest;
import com.iuh.librarysecuritybackend.dto.LoginResponse;

public interface AuthService {
    LoginResponse login(LoginRequest request);
}