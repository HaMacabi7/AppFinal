package com.microservicios.app.gateway.utils;


import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.cloud.gateway.filter.GatewayFilterChain;
import org.springframework.cloud.gateway.filter.GlobalFilter;
import org.springframework.http.HttpHeaders;
import org.springframework.http.HttpStatus;
import org.springframework.http.server.reactive.ServerHttpRequest;
import org.springframework.http.server.reactive.ServerHttpResponse;
import org.springframework.stereotype.Component;
import org.springframework.web.server.ServerWebExchange;
import reactor.core.publisher.Mono;

import java.util.List;

@Component
public class AuthenticationFilter implements GlobalFilter {

    @Autowired
    private JwtUtil jwtUtil;

    @Override
    public Mono<Void> filter(ServerWebExchange exchange, GatewayFilterChain chain) {
        ServerHttpRequest request = exchange.getRequest();

        //Define rutas públicas que no necesitan token
        final List<String> publicPaths = List.of(
        		"/api/login",
                "/api/login/registro" 
                , "/api/alumnos/uploads/img" 
           
        );

        // 2. Comprueba si la ruta es pública
        String path = request.getURI().getPath();
        boolean isPublic = publicPaths.stream().anyMatch(p -> path.startsWith(p));

        if (isPublic) {

            return chain.filter(exchange);
        }

        // 3. Si NO es pública, debe tener el header 'Authorization'
        if (!request.getHeaders().containsKey(HttpHeaders.AUTHORIZATION)) {
            return unauthorizedResponse(exchange, "No se proporcionó token");
        }

        // 4. Obtiene el header
        String authHeader = request.getHeaders().getFirst(HttpHeaders.AUTHORIZATION);

        // 5. Valida el formato 'Bearer '
        if (authHeader == null || !authHeader.startsWith("Bearer ")) {
            return unauthorizedResponse(exchange, "Formato de token inválido");
        }

        // 6. Extrae el token
        String token = authHeader.substring(7); // Quita "Bearer "

        // 7. Valida el token
        try {
            if (jwtUtil.validateToken(token)) {
                // Token válido, la petición continúa
                return chain.filter(exchange);
            } else {
                return unauthorizedResponse(exchange, "Token inválido o expirado");
            }
        } catch (Exception e) {
            return unauthorizedResponse(exchange, "Error en la validación del token");
        }
    }

    // Método helper para responder con 401 Unauthorized
    private Mono<Void> unauthorizedResponse(ServerWebExchange exchange, String message) {
        ServerHttpResponse response = exchange.getResponse();
        response.setStatusCode(HttpStatus.UNAUTHORIZED);
    
        return response.setComplete();
    }
}