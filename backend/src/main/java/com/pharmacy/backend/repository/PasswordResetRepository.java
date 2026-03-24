package com.pharmacy.backend.repository;

import com.pharmacy.backend.entity.PasswordReset;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;

public interface PasswordResetRepository extends JpaRepository<PasswordReset, Long> {
    Optional<PasswordReset> findTopByEmailOrderByExpiryTimeDesc(String email);

    Optional<PasswordReset> findByEmail(String email);

}