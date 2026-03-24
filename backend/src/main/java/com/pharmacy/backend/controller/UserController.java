package com.pharmacy.backend.controller;

import com.pharmacy.backend.entity.User;
import com.pharmacy.backend.repository.UserRepository;

import lombok.RequiredArgsConstructor;

import org.springframework.web.bind.annotation.*;
import org.springframework.security.core.Authentication;
import org.springframework.security.crypto.password.PasswordEncoder;

import java.util.Map;

@RestController
@RequestMapping("/user")
@RequiredArgsConstructor
public class UserController {

    private final UserRepository userRepo;
    private final PasswordEncoder passwordEncoder; // ✅ ADD THIS

    // ✅ GET PROFILE
    @GetMapping("/profile")
    public User getProfile(Authentication auth) {
        return userRepo.findByEmail(auth.getName()).orElseThrow();
    }

    // ✅ CHANGE PASSWORD
    @PostMapping("/change-password")
    public String changePassword(@RequestBody Map<String, String> req,
                                 Authentication auth) {

        User user = userRepo.findByEmail(auth.getName()).orElseThrow();

        user.setPassword(passwordEncoder.encode(req.get("password")));
        userRepo.save(user);

        return "Password updated";
    }
}