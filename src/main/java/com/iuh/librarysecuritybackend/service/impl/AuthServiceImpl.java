package com.iuh.librarysecuritybackend.service.impl;

import com.iuh.librarysecuritybackend.dto.LoginRequest;
import com.iuh.librarysecuritybackend.dto.LoginResponse;
import com.iuh.librarysecuritybackend.entity.User;
import com.iuh.librarysecuritybackend.repository.UserRepository;
import com.iuh.librarysecuritybackend.service.AuthService;
import org.springframework.stereotype.Service;

@Service
public class AuthServiceImpl implements AuthService {

    private final UserRepository userRepository;

    public AuthServiceImpl(UserRepository userRepository) {
        this.userRepository = userRepository;
    }

    @Override
    public LoginResponse login(LoginRequest request) {
        User user = userRepository.findByUsername(request.getUsername())
                .orElseThrow(() -> new RuntimeException("Sai username hoặc password"));

        if (!user.getPassword().equals(request.getPassword())) {
            throw new RuntimeException("Sai username hoặc password");
        }

        return new LoginResponse(
                user.getUsername(),
                user.getFullName(),
                user.getRole(),
                "Đăng nhập thành công"
        );
    }
}