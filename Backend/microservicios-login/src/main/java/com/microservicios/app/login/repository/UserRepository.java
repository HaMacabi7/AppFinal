package com.microservicios.app.login.repository;


import org.springframework.data.jpa.repository.JpaRepository;
import com.microservicios.app.login.model.User;

public interface UserRepository extends JpaRepository<User, Long> {
    User findByUsername(String username);
    boolean existsByUsername(String username);
}