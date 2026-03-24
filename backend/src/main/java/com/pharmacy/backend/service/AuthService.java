package com.pharmacy.backend.service;

import com.pharmacy.backend.dto.*;
import com.pharmacy.backend.entity.*;
import com.pharmacy.backend.repository.*;
import com.pharmacy.backend.util.JwtUtil;
import com.pharmacy.backend.repository.LoginHistoryRepository;
import com.pharmacy.backend.entity.LoginHistory;
import java.time.LocalDateTime;
import lombok.RequiredArgsConstructor;

import org.springframework.stereotype.Service;
import org.springframework.security.crypto.password.PasswordEncoder;

import java.time.LocalDateTime;
import java.util.Random;

@Service
@RequiredArgsConstructor
public class AuthService {

    private final UserRepository userRepository;
    private final RegistrationRequestRepository requestRepo;
    private final PasswordResetRepository resetRepo;
    private final PasswordEncoder encoder;
    private final JwtUtil jwtUtil;
    private final EmailService emailService;
    private final LoginHistoryRepository loginHistoryRepository;
    // ✅ LOGIN
    public LoginResponseDTO login(LoginRequestDTO dto) {

        User user = userRepository.findByEmail(dto.getEmail())
                .orElseThrow(() -> new RuntimeException("User not found"));

        // 🔒 CHECK LOCK
        if (user.isAccountLocked()) {

            if (user.getLockTime() != null &&
                    user.getLockTime().plusMinutes(30).isAfter(LocalDateTime.now())) {

                long minutesLeft = java.time.Duration.between(
                        LocalDateTime.now(),
                        user.getLockTime().plusMinutes(30)
                ).toMinutes();

                throw new RuntimeException("❌ Account locked. Try after " + minutesLeft + " minutes");
            }

            // ✅ AUTO UNLOCK AFTER 30 MINUTES
            user.setAccountLocked(false);
            user.setFailedAttempts(0);
            user.setLockTime(null);
            userRepository.save(user);
        }

        // ❌ WRONG PASSWORD
        if (!encoder.matches(dto.getPassword(), user.getPassword())) {

            user.setFailedAttempts(user.getFailedAttempts() + 1);

            // 🔒 LOCK AFTER 3 ATTEMPTS
            if (user.getFailedAttempts() >= 3) {
                user.setAccountLocked(true);
                user.setLockTime(LocalDateTime.now());
                user.setStatus("INACTIVE");
                userRepository.save(user);

                throw new RuntimeException("❌ Account locked for 30 minutes");
            }

            userRepository.save(user);

            int attemptsLeft = 3 - user.getFailedAttempts();

            throw new RuntimeException(
                    "❌ Invalid password. Attempts left: " + attemptsLeft
            );
        }

        // ✅ SUCCESS LOGIN
        user.setFailedAttempts(0);
        user.setAccountLocked(false);
        user.setLockTime(null);
        user.setLockTime(null);
        user.setStatus("ACTIVE");
        userRepository.save(user);

        String token = jwtUtil.generateToken(user.getEmail(), user.getRole());

        // ✅ LOGIN HISTORY
        loginHistoryRepository.save(LoginHistory.builder()
                .email(user.getEmail())
                .loginTime(LocalDateTime.now())
                .build());

        return new LoginResponseDTO(token, user.getEmail(), user.getRole());
    }
//    public LoginResponseDTO login(LoginRequestDTO dto) {
//
//        User user = userRepository.findByEmail(dto.getEmail())
//                .orElseThrow(() -> new RuntimeException("User not found"));
//
//        // ✅ CHECK LOCK
//        if (user.isAccountLocked()) {
//
//            // optional auto unlock after 30 mins
//            if (user.getLockTime() != null &&
//                    user.getLockTime().plusMinutes(30).isBefore(LocalDateTime.now())) {
//
//                user.setAccountLocked(false);
//                user.setFailedAttempts(0);
//                userRepository.save(user);
//
//            } else {
//                throw new RuntimeException("Account is locked. Try later.");
//            }
//        }
//
//        // ❌ WRONG PASSWORD
//        if (!encoder.matches(dto.getPassword(), user.getPassword())) {
//
//            user.setFailedAttempts(user.getFailedAttempts() + 1);
//
//            // lock after 3 attempts
//            if (user.getFailedAttempts() >= 3) {
//                user.setAccountLocked(true);
//                user.setLockTime(LocalDateTime.now());
//            }
//
//            userRepository.save(user);
//
//            throw new RuntimeException(
//                    "Invalid credentials. Attempts left: " + (3 - user.getFailedAttempts())
//            );
//        }
//
//        // ✅ SUCCESS LOGIN
//        user.setFailedAttempts(0);
//        userRepository.save(user);
//
//        String token = jwtUtil.generateToken(user.getEmail(), user.getRole());
//        loginHistoryRepository.save(LoginHistory.builder()
//                .email(user.getEmail())
//                .loginTime(LocalDateTime.now())
//                .build());
//        return new LoginResponseDTO(token, user.getEmail(), user.getRole());
//    }
//    public LoginResponseDTO login(LoginRequestDTO dto) {
//
//        User user = userRepository.findByEmail(dto.getEmail())
//                .orElseThrow(() -> new RuntimeException("User not found"));
//
//        // FIX: use encoder (not passwordEncoder)
//        if (!encoder.matches(dto.getPassword(), user.getPassword())) {
//            throw new RuntimeException("Invalid credentials");
//        }
//
//        String token = jwtUtil.generateToken(user.getEmail(), user.getRole());
//
//        return new LoginResponseDTO(token, user.getEmail(), user.getRole());
//    }

    // ✅ REGISTRATION REQUEST
    public String request(RegistrationRequestDTO dto) {

        requestRepo.save(RegistrationRequest.builder()
                .name(dto.getName())
                .email(dto.getEmail())
                .status("PENDING")
                .build());

        return "Request Sent";
    }

    // ✅ FORGOT PASSWORD (OTP)
    public String forgot(String email) {

        String otp = String.valueOf(new Random().nextInt(999999));

        resetRepo.save(PasswordReset.builder()
                .email(email)
                .otp(otp)
                .expiryTime(LocalDateTime.now().plusMinutes(5))
                .build());

        emailService.sendOtp(email, otp);

        return "OTP Sent";
    }

    // ✅ RESET PASSWORD
    public String reset(ResetPasswordDTO dto) {

        PasswordReset reset = resetRepo
                .findTopByEmailOrderByExpiryTimeDesc(dto.getEmail())
                .orElseThrow(() -> new RuntimeException("OTP not found"));
        if (!reset.getOtp().equals(dto.getOtp())) {
            throw new RuntimeException("Invalid OTP");
        }

        User user = userRepository.findByEmail(dto.getEmail())
                .orElseThrow(() -> new RuntimeException("User not found"));

        user.setPassword(encoder.encode(dto.getNewPassword()));
        userRepository.save(user);

        return "Password Updated";
    }
}