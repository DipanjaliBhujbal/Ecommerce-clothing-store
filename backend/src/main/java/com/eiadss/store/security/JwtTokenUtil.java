package com.eiadss.store.security;

import io.jsonwebtoken.Claims;
import io.jsonwebtoken.Jwts;
import io.jsonwebtoken.SignatureAlgorithm;
import io.jsonwebtoken.security.Keys;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.stereotype.Component;

import javax.crypto.SecretKey;
import java.util.Date;
import java.util.HashMap;
import java.util.Map;
import java.util.function.Function;

@Component
public class JwtTokenUtil {

    @Value("${jwt.secret:mySecretKey}")
    private String secret;

    @Value("${jwt.expiration:86400}") // 24 hours in seconds
    private Long expiration;

    @Value("${jwt.refresh-expiration:604800}") // 7 days in seconds
    private Long refreshExpiration;

    private SecretKey getSigningKey() {
        return Keys.hmacShaKeyFor(secret.getBytes());
    }

    // Generate token for user
    public String generateToken(UserDetails userDetails) {
        Map<String, Object> claims = new HashMap<>();
        
        // Add user role to claims
        if (userDetails.getAuthorities() != null && !userDetails.getAuthorities().isEmpty()) {
            claims.put("roles", userDetails.getAuthorities().stream()
                    .map(auth -> auth.getAuthority())
                    .toArray());
        }
        
        return createToken(claims, userDetails.getUsername());
    }

    // Create token with claims
    private String createToken(Map<String, Object> claims, String subject) {
        Date now = new Date();
        Date expiryDate = new Date(now.getTime() + expiration * 1000);

        return Jwts.builder()
                .setClaims(claims)
                .setSubject(subject)
                .setIssuedAt(now)
                .setExpiration(expiryDate)
                .signWith(getSigningKey(), SignatureAlgorithm.HS512)
                .compact();
    }

    // Generate refresh token
    public String generateRefreshToken(UserDetails userDetails) {
        Date now = new Date();
        Date expiryDate = new Date(now.getTime() + refreshExpiration * 1000);

        return Jwts.builder()
                .setSubject(userDetails.getUsername())
                .setIssuedAt(now)
                .setExpiration(expiryDate)
                .signWith(getSigningKey(), SignatureAlgorithm.HS512)
                .compact();
    }

    // Extract username from token
    public String getUsernameFromToken(String token) {
        return getClaimFromToken(token, Claims::getSubject);
    }

    // Extract expiration date from token
    public Date getExpirationDateFromToken(String token) {
        return getClaimFromToken(token, Claims::getExpiration);
    }

    // Extract specific claim from token
    public <T> T getClaimFromToken(String token, Function<Claims, T> claimsResolver) {
        final Claims claims = getAllClaimsFromToken(token);
        return claimsResolver.apply(claims);
    }

    // Extract all claims from token
    private Claims getAllClaimsFromToken(String token) {
        return Jwts.parserBuilder()
                .setSigningKey(getSigningKey())
                .build()
                .parseClaimsJws(token)
                .getBody();
    }

    // Check if token is expired
    private Boolean isTokenExpired(String token) {
        final Date expiration = getExpirationDateFromToken(token);
        return expiration.before(new Date());
    }

    // Validate token
    public Boolean validateToken(String token, UserDetails userDetails) {
        final String username = getUsernameFromToken(token);
        return (username.equals(userDetails.getUsername()) && !isTokenExpired(token));
    }

    // Check if token is valid (without user details)
    public Boolean isTokenValid(String token) {
        try {
            getAllClaimsFromToken(token);
            return !isTokenExpired(token);
        } catch (Exception e) {
            return false;
        }
    }

    // Extract user roles from token
    @SuppressWarnings("unchecked")
    public String[] getRolesFromToken(String token) {
        Claims claims = getAllClaimsFromToken(token);
        Object rolesObj = claims.get("roles");
        
        if (rolesObj instanceof java.util.List) {
            java.util.List<String> rolesList = (java.util.List<String>) rolesObj;
            return rolesList.toArray(new String[0]);
        }
        
        return new String[0];
    }

    // Check if user has admin role
    public Boolean isAdmin(String token) {
        try {
            String[] roles = getRolesFromToken(token);
            for (String role : roles) {
                if ("ROLE_ADMIN".equals(role)) {
                    return true;
                }
            }
            return false;
        } catch (Exception e) {
            return false;
        }
    }

    // Get token remaining time in seconds
    public Long getTokenRemainingTime(String token) {
        try {
            Date expiration = getExpirationDateFromToken(token);
            Date now = new Date();
            return (expiration.getTime() - now.getTime()) / 1000;
        } catch (Exception e) {
            return 0L;
        }
    }

    // Refresh token (generate new token from refresh token)
    public String refreshToken(String refreshToken) {
        try {
            Claims claims = getAllClaimsFromToken(refreshToken);
            String username = claims.getSubject();
            
            // Create new access token with same claims (except expiration)
            Map<String, Object> newClaims = new HashMap<>(claims);
            newClaims.remove("exp");
            newClaims.remove("iat");
            
            Date now = new Date();
            Date expiryDate = new Date(now.getTime() + expiration * 1000);

            return Jwts.builder()
                    .setClaims(newClaims)
                    .setSubject(username)
                    .setIssuedAt(now)
                    .setExpiration(expiryDate)
                    .signWith(getSigningKey(), SignatureAlgorithm.HS512)
                    .compact();
        } catch (Exception e) {
            throw new RuntimeException("Invalid refresh token", e);
        }
    }

    // Extract token from header
    public String extractTokenFromHeader(String authHeader) {
        if (authHeader != null && authHeader.startsWith("Bearer ")) {
            return authHeader.substring(7);
        }
        return null;
    }

    // Generate token with custom claims
    public String generateTokenWithClaims(String username, Map<String, Object> additionalClaims) {
        Map<String, Object> claims = new HashMap<>(additionalClaims);
        claims.put("sub", username);
        
        Date now = new Date();
        Date expiryDate = new Date(now.getTime() + expiration * 1000);

        return Jwts.builder()
                .setClaims(claims)
                .setIssuedAt(now)
                .setExpiration(expiryDate)
                .signWith(getSigningKey(), SignatureAlgorithm.HS512)
                .compact();
    }

    // Get token issuer (if set)
    public String getTokenIssuer(String token) {
        try {
            Claims claims = getAllClaimsFromToken(token);
            return claims.getIssuer();
        } catch (Exception e) {
            return null;
        }
    }

    // Get token audience (if set)
    public String getTokenAudience(String token) {
        try {
            Claims claims = getAllClaimsFromToken(token);
            return claims.getAudience();
        } catch (Exception e) {
            return null;
        }
    }

    // Validate token for admin endpoints
    public Boolean validateAdminToken(String token) {
        try {
            if (!isTokenValid(token)) {
                return false;
            }
            
            return isAdmin(token);
        } catch (Exception e) {
            return false;
        }
    }

    // Parse JWT token without validation (for debugging)
    public Map<String, Object> parseToken(String token) {
        try {
            Claims claims = getAllClaimsFromToken(token);
            Map<String, Object> tokenInfo = new HashMap<>();
            
            tokenInfo.put("subject", claims.getSubject());
            tokenInfo.put("issuedAt", claims.getIssuedAt());
            tokenInfo.put("expiration", claims.getExpiration());
            tokenInfo.put("roles", getRolesFromToken(token));
            tokenInfo.put("issuer", claims.getIssuer());
            tokenInfo.put("audience", claims.getAudience());
            
            // Add custom claims
            for (String key : claims.keySet()) {
                if (!key.equals("sub") && !key.equals("iat") && !key.equals("exp") && 
                    !key.equals("roles") && !key.equals("iss") && !key.equals("aud")) {
                    tokenInfo.put(key, claims.get(key));
                }
            }
            
            return tokenInfo;
        } catch (Exception e) {
            Map<String, Object> error = new HashMap<>();
            error.put("error", "Failed to parse token: " + e.getMessage());
            return error;
        }
    }
}
