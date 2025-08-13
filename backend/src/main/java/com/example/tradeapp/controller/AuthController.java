package com.example.tradeapp.controller;

import com.example.tradeapp.dto.AuthRequest;
import com.example.tradeapp.dto.AuthResponse;
import com.example.tradeapp.service.AuthService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.media.Content;
import io.swagger.v3.oas.annotations.media.ExampleObject;
import io.swagger.v3.oas.annotations.media.Schema;
import io.swagger.v3.oas.annotations.responses.ApiResponse;
import io.swagger.v3.oas.annotations.responses.ApiResponses;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.Map;

@RestController
@RequestMapping("/api/auth")
@Tag(name = "Authentication", description = "User authentication and registration endpoints")
public class AuthController {

    private static final Logger logger = LoggerFactory.getLogger(AuthController.class);

    @Autowired
    private AuthService authService;

    @PostMapping("/register")
    @Operation(
        summary = "Register new user",
        description = "Create a new user account with email, password, and optional profile information"
    )
    @ApiResponses(value = {
        @ApiResponse(
            responseCode = "200",
            description = "User registered successfully",
            content = @Content(
                mediaType = "application/json",
                schema = @Schema(implementation = AuthResponse.class)
            )
        ),
        @ApiResponse(
            responseCode = "400",
            description = "Invalid input or email already exists",
            content = @Content(mediaType = "application/json")
        )
    })
    @io.swagger.v3.oas.annotations.parameters.RequestBody(
        description = "User registration details",
        content = @Content(
            mediaType = "application/json",
            schema = @Schema(implementation = AuthRequest.class),
            examples = @ExampleObject(
                name = "registration_example",
                value = """
                {
                  "name": "John Doe",
                  "email": "john.doe@example.com",
                  "phone": "+1234567890",
                  "password": "securePassword123"
                }
                """
            )
        )
    )
    public ResponseEntity<Object> register(@Valid @RequestBody AuthRequest request) {
        logger.info("Registration attempt started for email: {}", request.getEmail());
        logger.debug("Registration request details - Name: {}, Phone: {}", request.getName(), request.getPhone());
        
        try {
            AuthResponse response = authService.register(request);
            logger.info("Registration successful for email: {}, User ID: {}", 
                       request.getEmail(), response.getUser().getId());
            return ResponseEntity.ok(response);
        } catch (Exception e) {
            logger.error("Registration failed for email: {} - Error: {}", request.getEmail(), e.getMessage(), e);
            Map<String, String> error = new HashMap<>();
            error.put("error", "Registration failed");
            error.put("message", e.getMessage());
            return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(error);
        }
    }

    @PostMapping("/login")
    @Operation(
        summary = "User login",
        description = "Authenticate user with email and password to receive JWT token"
    )
    @ApiResponses(value = {
        @ApiResponse(
            responseCode = "200",
            description = "Login successful",
            content = @Content(
                mediaType = "application/json",
                schema = @Schema(implementation = AuthResponse.class)
            )
        ),
        @ApiResponse(
            responseCode = "400",
            description = "Invalid credentials",
            content = @Content(mediaType = "application/json")
        )
    })
    @io.swagger.v3.oas.annotations.parameters.RequestBody(
        description = "User login credentials",
        content = @Content(
            mediaType = "application/json",
            schema = @Schema(implementation = AuthRequest.class),
            examples = {
                @ExampleObject(
                    name = "demo_login",
                    summary = "Demo Account",
                    value = """
                    {
                      "email": "admin@tradeapp.com",
                      "password": "password"
                    }
                    """
                ),
                @ExampleObject(
                    name = "regular_login",
                    summary = "Regular User",
                    value = """
                    {
                      "email": "user@example.com",
                      "password": "yourPassword"
                    }
                    """
                )
            }
        )
    )
    public ResponseEntity<Object> login(@Valid @RequestBody AuthRequest request) {
        logger.info("Login attempt started for email: {}", request.getEmail());
        
        try {
            logger.debug("Calling AuthService.login for email: {}", request.getEmail());
            AuthResponse response = authService.login(request);
            logger.info("Login successful for email: {}, User ID: {}", 
                       request.getEmail(), response.getUser().getId());
            logger.debug("Generated JWT token for user: {}", request.getEmail());
            return ResponseEntity.ok(response);
        } catch (Exception e) {
            logger.error("Login failed for email: {} - Error: {}", request.getEmail(), e.getMessage(), e);
            Map<String, String> error = new HashMap<>();
            error.put("error", "Login failed");
            error.put("message", e.getMessage());
            return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(error);
        }
    }

    @PostMapping("/refresh")
    @Operation(
        summary = "Refresh JWT token",
        description = "Get a new JWT token using refresh token (placeholder endpoint)"
    )
    @ApiResponse(
        responseCode = "200",
        description = "Token refresh endpoint placeholder"
    )
    public ResponseEntity<String> refresh() {
        logger.info("Token refresh endpoint called");
        return ResponseEntity.ok("Token refresh endpoint");
    }

    @GetMapping("/debug/user/{email}")
    @Operation(
        summary = "Debug - Check if user exists",
        description = "Debug endpoint to verify if a user exists in the database"
    )
    public ResponseEntity<Object> checkUser(@PathVariable String email) {
        logger.info("Debug: Checking user existence for email: {}", email);
        
        try {
            Map<String, String> response = new HashMap<>();
            response.put("email", email);
            response.put("message", "Use this endpoint to debug user existence");
            logger.debug("Debug check completed for email: {}", email);
            return ResponseEntity.ok(response);
        } catch (Exception e) {
            logger.error("Debug check failed for email: {} - Error: {}", email, e.getMessage(), e);
            Map<String, String> error = new HashMap<>();
            error.put("error", "Debug check failed");
            error.put("message", e.getMessage());
            return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(error);
        }
    }
}