package com.example.demo.util;

import com.auth0.jwt.JWT;
import com.auth0.jwt.algorithms.Algorithm;
import com.auth0.jwt.interfaces.DecodedJWT;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Component;
import java.util.Date;

@Component
public class JwtUtil {

    private final Algorithm algorithm;

    public JwtUtil(@Value("${app.jwt.secret}") String secret) {
        this.algorithm = Algorithm.HMAC256(secret);
    }
    
    public String generateToken(Long id, String role) {
        return JWT.create()
                .withClaim("id", id)
                .withClaim("role", role)
                .withExpiresAt(new Date(System.currentTimeMillis() + 86400000))
                .sign(algorithm);
    }
    
    public DecodedJWT verifyAndDecode(String token) {
        return JWT.require(algorithm)
                .build()
                .verify(token);
    }
}
