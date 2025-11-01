package com.microservicios.app.login.security;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Component;

import io.jsonwebtoken.Jwts;

import io.jsonwebtoken.security.Keys;
import jakarta.annotation.PostConstruct;

import java.nio.charset.StandardCharsets;

import java.util.Date;
import javax.crypto.SecretKey;


@Component
public class JwtUtil {

    @Value("${jwt.secret}")
    private String secretString;

    private SecretKey secretKey;

 
 // Convierte String secreto en un objeto Key seguro
    @PostConstruct
    public void init() {
        byte[] keyBytes = secretString.getBytes(StandardCharsets.UTF_8);
        this.secretKey = Keys.hmacShaKeyFor(keyBytes);
    }

 // Método para generar un token
    public String generateToken(String username) {
        long now = System.currentTimeMillis();
        long validityInMilliseconds = 1000 * 60 * 60 * 10; // 10 horas

        return Jwts.builder()
                .setSubject(username)
                .setIssuedAt(new Date(now))
                .setExpiration(new Date(now + validityInMilliseconds))
                // Firma el token con la clave segura
                .signWith(secretKey)
                .compact();
    }
}