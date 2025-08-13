package com.example.tradeapp.service;

import com.example.tradeapp.dto.AuthRequest;
import com.example.tradeapp.dto.AuthResponse;
import com.example.tradeapp.entity.User;
import com.example.tradeapp.exception.CustomExceptions;
import com.example.tradeapp.repository.UserRepository;
import com.example.tradeapp.security.JwtUtil;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.BadCredentialsException;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.AuthenticationException;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@Transactional
public class AuthService {

    private static final Logger logger = LoggerFactory.getLogger(AuthService.class);

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private PasswordEncoder passwordEncoder;

    @Autowired
    private JwtUtil jwtUtil;

    @Autowired
    private AuthenticationManager authenticationManager;

    public AuthResponse register(AuthRequest request) {
        logger.info("Starting user registration for email: {}", request.getEmail());
        
        try {
            // Check if user already exists
            logger.debug("Checking if user already exists with email: {}", request.getEmail());
            if (userRepository.existsByEmail(request.getEmail())) {
                logger.warn("Registration failed - Email already exists: {}", request.getEmail());
                throw new CustomExceptions.EmailAlreadyExistsException("Email already exists: " + request.getEmail());
            }

            // Create new user
            logger.debug("Creating new user entity for email: {}", request.getEmail());
            User user = new User();
            user.setName(request.getName());
            user.setEmail(request.getEmail());
            user.setPhone(request.getPhone());
            
            // Encode password
            logger.debug("Encoding password for user: {}", request.getEmail());
            String encodedPassword = passwordEncoder.encode(request.getPassword());
            user.setPassword(encodedPassword);
            logger.debug("Password encoded successfully for user: {}", request.getEmail());

            // Save user
            logger.debug("Saving user to database: {}", request.getEmail());
            user = userRepository.save(user);
            logger.info("User saved successfully with ID: {} for email: {}", user.getId(), request.getEmail());

            // Generate JWT token
            logger.debug("Generating JWT token for user: {}", request.getEmail());
            String token = jwtUtil.generateToken(user);
            logger.info("JWT token generated successfully for user: {}", request.getEmail());

            AuthResponse response = new AuthResponse(token, user);
            logger.info("Registration completed successfully for email: {}, User ID: {}", 
                       request.getEmail(), user.getId());
            return response;
            
        } catch (CustomExceptions.EmailAlreadyExistsException e) {
            logger.error("Registration failed - Email already exists: {}", request.getEmail());
            throw e;
        } catch (Exception e) {
            logger.error("Unexpected error during registration for email: {} - Error: {}", 
                        request.getEmail(), e.getMessage(), e);
            throw new RuntimeException("Registration failed: " + e.getMessage(), e);
        }
    }

    public AuthResponse login(AuthRequest request) {
        logger.info("Starting login process for email: {}", request.getEmail());
        
        try {
            // Check if user exists
            logger.debug("Checking if user exists in database: {}", request.getEmail());
            User user = userRepository.findByEmail(request.getEmail()).orElse(null);
            
            if (user == null) {
                logger.warn("Login failed - User not found: {}", request.getEmail());
                throw new CustomExceptions.InvalidCredentialsException("Invalid email or password");
            }
            
            logger.debug("User found in database with ID: {} for email: {}", user.getId(), request.getEmail());

            // Authenticate user
            logger.debug("Attempting authentication with AuthenticationManager for: {}", request.getEmail());
            Authentication authentication = authenticationManager.authenticate(
                new UsernamePasswordAuthenticationToken(request.getEmail(), request.getPassword())
            );
            logger.debug("Authentication successful for user: {}", request.getEmail());

            // Get authenticated user
            User authenticatedUser = (User) authentication.getPrincipal();
            logger.debug("Retrieved authenticated user with ID: {}", authenticatedUser.getId());

            // Generate JWT token
            logger.debug("Generating JWT token for authenticated user: {}", request.getEmail());
            String token = jwtUtil.generateToken(authenticatedUser);
            logger.info("JWT token generated successfully for user: {}", request.getEmail());

            AuthResponse response = new AuthResponse(token, authenticatedUser);
            logger.info("Login completed successfully for email: {}, User ID: {}", 
                       request.getEmail(), authenticatedUser.getId());
            return response;
            
        } catch (AuthenticationException e) {
            logger.error("Authentication failed for email: {} - Error: {}", request.getEmail(), e.getMessage());
            throw new CustomExceptions.InvalidCredentialsException("Invalid email or password");
        } catch (CustomExceptions.InvalidCredentialsException e) {
            logger.error("Login failed - Invalid credentials for email: {}", request.getEmail());
            throw e;
        } catch (Exception e) {
            logger.error("Unexpected error during login for email: {} - Error: {}", 
                        request.getEmail(), e.getMessage(), e);
            throw new RuntimeException("Login failed: " + e.getMessage(), e);
        }
    }
}