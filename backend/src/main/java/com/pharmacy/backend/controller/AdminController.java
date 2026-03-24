package com.pharmacy.backend.controller;
import com.pharmacy.backend.entity.LoginHistory;
import com.pharmacy.backend.entity.RegistrationRequest;
import com.pharmacy.backend.service.AdminService;
import com.pharmacy.backend.entity.User;
import lombok.RequiredArgsConstructor;

import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/admin")
@RequiredArgsConstructor
public class AdminController {

    private final AdminService service;

    // ✅ GET ALL REQUESTS
    @GetMapping("/requests")
    public List<RegistrationRequest> get() {
        return service.getAll();
    }

    // ✅ APPROVE REQUEST
    @PostMapping("/approve/{id}")
    public String approve(@PathVariable Long id) {
        return service.approve(id);
    }

    // ✅ REJECT REQUEST
    @PostMapping("/reject/{id}")
    public String reject(@PathVariable Long id) {
        return service.reject(id);
    }
    // LOCK
    @PostMapping("/lock/{id}")
    public String lock(@PathVariable Long id) {
        return service.lockUser(id);
    }

    // UNLOCK
    @PostMapping("/unlock/{id}")
    public String unlock(@PathVariable Long id) {
        return service.unlockUser(id);
    }

    // DELETE
    @DeleteMapping("/delete/{id}")
    public String delete(@PathVariable Long id) {
        return service.deleteUser(id);
    }
    @GetMapping("/login-history")
    public List<LoginHistory> history() {
        return service.getLoginHistory();
    }
    @GetMapping("/users")
    public List<User> getUsers() {
        return service.getAllUsers();
    }
}