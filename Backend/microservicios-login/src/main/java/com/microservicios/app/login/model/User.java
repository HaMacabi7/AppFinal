package com.microservicios.app.login.model;

import jakarta.persistence.*;
import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import lombok.*;

import java.time.LocalDateTime;

@Entity
@Table(name = "auth_users", uniqueConstraints = @UniqueConstraint(name="uk_auth_users_username", columnNames = "username"))
@Getter @Setter @NoArgsConstructor @AllArgsConstructor @Builder
public class User {
	
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @NotBlank
    @Column(nullable=false, length=60)
    private String username;

    @NotBlank
    @Column(nullable=false, length=120)
    private String password; // BCrypt

    @Email
    @Column(length=120)
    private String email;

    @Column(nullable=false)
    private Boolean enabled = true;

    @Column(name="created_at", nullable=false)
    private LocalDateTime createdAt = LocalDateTime.now();
}