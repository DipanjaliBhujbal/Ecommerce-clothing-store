package com.eiadss.store.service;

import com.eiadss.store.dto.SignUpRequest;
import com.eiadss.store.entity.User;
import com.eiadss.store.entity.Role;
import com.eiadss.store.dao.UserRepo;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import java.util.UUID;

@Service
public class AuthenticationService {

    @Autowired
    private UserRepo userRepo;

    @Autowired
    private PasswordEncoder passwordEncoder;

    public User registerUser(SignUpRequest signUpRequest) {
        User user = new User();
        user.setUserName(signUpRequest.getUserName());
        user.setFirstName(signUpRequest.getFirstName());
        user.setLastName(signUpRequest.getLastName());
        user.setEmail(signUpRequest.getEmail());
        user.setPassword(passwordEncoder.encode(signUpRequest.getPassword()));
        user.setNumber(signUpRequest.getNumber());
        user.setGender(signUpRequest.getGender());
        user.setAddress(signUpRequest.getAddress());
        user.setPostalCode(signUpRequest.getPostalCode());
        user.setDateOfBirth(signUpRequest.getDateOfBirth());
        user.setRole(Role.CUSTOMER);
        
        String emailVerificationToken = UUID.randomUUID().toString();
        user.setEmailVerificationToken(emailVerificationToken);
        user.setEmailVerified(false);
        user.setPhoneVerified(false);

        return userRepo.save(user);
    }

    public User getUserByUsernameOrEmail(String usernameOrEmail) {
        return userRepo.findByUserName(usernameOrEmail)
                .orElseGet(() -> userRepo.findByEmail(usernameOrEmail)
                        .orElseThrow(() -> new RuntimeException("User not found")));
    }

    public boolean existsByUsername(String username) {
        return userRepo.existsByUserName(username);
    }

    public boolean existsByEmail(String email) {
        return userRepo.existsByEmail(email);
    }

    public User verifyEmail(String token) {
        User user = userRepo.findByEmailVerificationToken(token)
                .orElseThrow(() -> new RuntimeException("Invalid verification token"));
        
        user.setEmailVerified(true);
        user.setEmailVerificationToken(null);
        
        return userRepo.save(user);
    }

    public User createPasswordResetToken(String email) {
        User user = userRepo.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("User not found"));
        
        String resetToken = UUID.randomUUID().toString();
        user.setPasswordResetToken(resetToken);
        user.setPasswordResetExpiry(new java.sql.Date(System.currentTimeMillis() + 3600000)); // 1 hour
        
        return userRepo.save(user);
    }

    public User resetPassword(String token, String newPassword) {
        User user = userRepo.findByPasswordResetToken(token)
                .orElseThrow(() -> new RuntimeException("Invalid reset token"));
        
        if (user.getPasswordResetExpiry().before(new java.sql.Date(System.currentTimeMillis()))) {
            throw new RuntimeException("Reset token has expired");
        }
        
        user.setPassword(passwordEncoder.encode(newPassword));
        user.setPasswordResetToken(null);
        user.setPasswordResetExpiry(null);
        
        return userRepo.save(user);
    }

    public User getUserByPasswordResetToken(String token) {
        return userRepo.findByPasswordResetToken(token)
                .orElseThrow(() -> new RuntimeException("Invalid reset token"));
    }
}
