package service;

import io.quarkus.hibernate.orm.panache.PanacheRepository;
import io.quarkus.security.Authenticated;
import javax.enterprise.context.ApplicationScoped;
import javax.inject.Inject;
import javax.transaction.Transactional;
import javax.ws.rs.core.Response;
import java.util.List;
import java.util.Optional;
import java.util.Base64;
import javax.crypto.SecretKey;
import javax.crypto.spec.SecretKeySpec;
import io.jsonwebtoken.Claims;
import io.jsonwebtoken.Jwts;
import io.jsonwebtoken.SignatureAlgorithm;
import java.util.Date;

@ApplicationScoped
public class AuthService {

    @Inject
    AppDbContext db;

    @Inject
    javax.config.Config config;

    public LoginResponse login(String email, String password) {
        User user = db.users.find("email", email).firstResult();
        if (user == null || !BCrypt.checkpw(password, user.getPasswordHash())) return null;

        byte[] keyBytes = config.getValue("Jwt:Key", String.class).getBytes();
        SecretKey key = new SecretKeySpec(keyBytes, 0, keyBytes.length, "HmacSHA256");

        Claims claims = Jwts.claims().setSubject(user.getId().toString());
        claims.put("name", user.getName());
        claims.put("role", user.getRole());
        claims.put("email", user.getEmail());

        String token = Jwts.builder()
                .setClaims(claims)
                .setIssuedAt(new Date())
                .setExpiration(new Date(System.currentTimeMillis() + 28800000)) // 8 hours
                .signWith(key, SignatureAlgorithm.HS256)
                .compact();

        return new LoginResponse(token, user.getRole(), user.getName());
    }
}