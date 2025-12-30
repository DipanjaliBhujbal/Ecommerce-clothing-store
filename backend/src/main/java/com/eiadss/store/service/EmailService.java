package com.eiadss.store.service;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;

@Service
public class EmailService {

    @Value("${app.email.from:noreply@ecommerce.com}")
    private String fromEmail;

    public void sendVerificationEmail(String toEmail, String otp) {
        // In production, integrate with email service like SendGrid, JavaMail, etc.
        // For demo purposes, we'll just log the email
        System.out.println("Sending verification email to: " + toEmail);
        System.out.println("Verification OTP: " + otp);
        
        // Example email template:
        String subject = "Verify Your Email Address";
        String body = String.format(
            "Hello,\n\n" +
            "Please use the following OTP to verify your email address:\n" +
            "OTP: %s\n\n" +
            "This OTP will expire in 10 minutes.\n\n" +
            "Best regards,\n" +
            "E-commerce Clothing Store Team",
            otp
        );
        
        // In production, use actual email service:
        // sendEmail(toEmail, subject, body);
    }

    public void sendPasswordResetEmail(String toEmail, String resetToken) {
        System.out.println("Sending password reset email to: " + toEmail);
        System.out.println("Reset token: " + resetToken);
        
        String subject = "Reset Your Password";
        String body = String.format(
            "Hello,\n\n" +
            "You requested to reset your password. Click the link below to reset:\n" +
            "Reset Link: http://localhost:5173/reset-password?token=%s\n\n" +
            "This link will expire in 1 hour.\n\n" +
            "If you didn't request this, please ignore this email.\n\n" +
            "Best regards,\n" +
            "E-commerce Clothing Store Team",
            resetToken
        );
        
        // In production, use actual email service
    }

    private void sendEmail(String to, String subject, String body) {
        // Implementation with JavaMail, SendGrid, or other email service
        // This is a placeholder for actual email sending logic
    }
}
