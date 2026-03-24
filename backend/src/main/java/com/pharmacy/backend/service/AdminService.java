package com.pharmacy.backend.service;
import com.pharmacy.backend.repository.LoginHistoryRepository;
import com.pharmacy.backend.entity.LoginHistory;
import com.pharmacy.backend.entity.RegistrationRequest;
import com.pharmacy.backend.entity.User;
import com.pharmacy.backend.repository.RegistrationRequestRepository;
import com.pharmacy.backend.repository.UserRepository;
import java.time.LocalDateTime;
import lombok.RequiredArgsConstructor;
//private final LoginHistoryRepository loginHistoryRepository;
import org.springframework.stereotype.Service;
import org.springframework.security.crypto.password.PasswordEncoder;

import java.util.List;

@Service
@RequiredArgsConstructor
public class AdminService {
    private final RegistrationRequestRepository requestRepo;
    private final UserRepository userRepo;
    private final EmailService emailService;
    private final PasswordEncoder encoder;
    private final LoginHistoryRepository loginHistoryRepository;
    // ✅ GET ALL REQUESTS
    public List<RegistrationRequest> getAll() {
        return requestRepo.findAll();
    }

    // ✅ APPROVE REQUEST
    public String approve(Long id) {

        RegistrationRequest r = requestRepo.findById(id)
                .orElseThrow(() -> new RuntimeException("Request not found"));

        String pass = "temp123";

        userRepo.save(User.builder()
                .name(r.getName())
                .email(r.getEmail())
                .password(encoder.encode(pass))
                .role("EMPLOYEE")
                .status("ACTIVE")
                .build());

        emailService.sendPassword(r.getEmail(), pass);

//        r.setStatus("APPROVED");
//        requestRepo.save(r)
    requestRepo.delete(r); ;

        return "Approved";
    }

    // ✅ REJECT REQUEST
    public String reject(Long id) {

        RegistrationRequest r = requestRepo.findById(id)
                .orElseThrow(() -> new RuntimeException("Request not found"));

     //   r.setStatus("REJECTED");
        requestRepo.delete(r);

        return "Rejected";
    }
    // ✅ LOCK USER
    public String lockUser(Long id) {
        User user = userRepo.findById(id).orElseThrow();

        if (user.getRole().equals("ADMIN")) {
            return "❌ Cannot lock admin";
        }

        user.setStatus("LOCKED");
        user.setAccountLocked(true);
        user.setLockTime(LocalDateTime.now());
        userRepo.save(user);
        return "User Locked";
    }

    // ✅ UNLOCK USER
    public String unlockUser(Long id) {
        User user = userRepo.findById(id).orElseThrow();
        if (user.getRole().equals("ADMIN")) {
            return "❌ Admin already active";
        }

        user.setStatus("ACTIVE");

        user.setAccountLocked(false);
        user.setFailedAttempts(0);
        user.setLockTime(null);
        user.setStatus("ACTIVE");
        userRepo.save(user);
        return "User Unlocked";
    }

    // ✅ DELETE USER
    public String deleteUser(Long id) {
        User user = userRepo.findById(id).orElseThrow();

        if (user.getRole().equals("ADMIN")) {
            return "❌ Cannot delete admin";
        }

        userRepo.deleteById(id);
        return "User Deleted";
    }
    public List<LoginHistory> getLoginHistory() {
        return loginHistoryRepository.findAll();
    }
    public List<User> getAllUsers() {
        return userRepo.findAll();
    }

}