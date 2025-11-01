package com.microservicios.app.login.controller;


import com.microservicios.app.login.model.User;
import com.microservicios.app.login.repository.UserRepository;
import com.microservicios.app.login.security.JwtUtil;
import lombok.Data;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.Collections;
import java.util.Map;
import lombok.*;


@RestController
@RequestMapping("/api/login")
public class LoginController {

    @Autowired
    private UserRepository usuarioRepository;

    @Autowired
    private BCryptPasswordEncoder passwordEncoder;

    @Autowired
    private JwtUtil jwtUtil;

    // DTO simple para recibir datos del login
    @Data
    static class LoginRequest {
        private String username;
        private String password;
    }
    
    
    @Data
    static class RegistroRequest {
        private String username;
        private String password;
        private String email;
    
    
    }
        
    @PostMapping
    public ResponseEntity<?> login(@RequestBody LoginRequest loginRequest) {
        
        User usuario = usuarioRepository.findByUsername(loginRequest.getUsername());

        // 1. Verificar si el usuario existe
        if (usuario == null) {
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body("Credenciales inválidas");
        }

        // 2. Verificar si la contraseña coincide
        if (passwordEncoder.matches(loginRequest.getPassword(), usuario.getPassword())) {
            
            // 3. Si todo es correcto, generar el token
            String token = jwtUtil.generateToken(usuario.getUsername());
            
            // 4. Devolver el token en un JSON
            Map<String, String> response = Collections.singletonMap("token", token);
            return ResponseEntity.ok(response);
            
        } else {
            // Contraseña incorrecta
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body("Credenciales inválidas");
        }
    }
    
    @PostMapping("/registro")
    public ResponseEntity<?> registrarUsuario(@RequestBody RegistroRequest registroRequest) {
        
        // 1. Verificar si el username o email ya existen
        if (usuarioRepository.findByUsername(registroRequest.getUsername()) != null) {
            return ResponseEntity.status(HttpStatus.BAD_REQUEST).body("Error: El nombre de usuario ya existe");
        }
        
        //validación similar para el email

        //Crear el nuevo usuario
        User nuevoUsuario = new User();
        nuevoUsuario.setUsername(registroRequest.getUsername());
        nuevoUsuario.setEmail(registroRequest.getEmail());
        
       
        nuevoUsuario.setPassword(passwordEncoder.encode(registroRequest.getPassword()));
        
        // El 'enabled' y 'created_at' se manejan solos gracias al @PrePersist y @CreationTimestamp
        
        //Guardar el usuario
        usuarioRepository.save(nuevoUsuario);
        
        return ResponseEntity.status(HttpStatus.CREATED).body("Usuario registrado exitosamente");
    }
    
}