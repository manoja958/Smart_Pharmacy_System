package com.pharmacy.backend.entity;

import jakarta.persistence.*;
import lombok.*;

import java.time.LocalDateTime;

@Entity
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class User {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String name;

    @Column(unique = true)
    private String email;

    private String password;

    private String role; // ADMIN / EMPLOYEE

    private int failedAttempts;
//private String status;
    private boolean accountLocked;

    private LocalDateTime lockTime;

    private String status; // ACTIVE / INACTIVE
}