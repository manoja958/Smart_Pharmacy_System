package com.pharmacy.backend.controller;

import com.pharmacy.backend.dto.*;
import com.pharmacy.backend.service.AuthService;

import lombok.RequiredArgsConstructor;

import org.springframework.web.bind.annotation.*;
@CrossOrigin(origins = "http://localhost:5173")
@RestController
@RequestMapping("/auth")
@RequiredArgsConstructor
public class AuthController {

    private final AuthService service;

    // ✅ LOGIN (ONLY ONE METHOD)
    @PostMapping("/login")
    public LoginResponseDTO login(@RequestBody LoginRequestDTO dto) {
        return service.login(dto);
    }

    // ✅ REQUEST REGISTRATION
    @PostMapping("/request-registration")
    public String request(@RequestBody RegistrationRequestDTO dto) {
        return service.request(dto);
    }

    // ✅ FORGOT PASSWORD
    @PostMapping("/forgot-password")
    public String forgot(@RequestParam String email) {
        return service.forgot(email);
    }

    // ✅ RESET PASSWORD
    @PostMapping("/reset-password")
    public String reset(@RequestBody ResetPasswordDTO dto) {
        return service.reset(dto);
    }
}