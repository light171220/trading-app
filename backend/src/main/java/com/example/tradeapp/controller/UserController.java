package com.example.tradeapp.controller;

import com.example.tradeapp.dto.AuthResponse;
import com.example.tradeapp.entity.User;
import com.example.tradeapp.service.UserService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.math.BigDecimal;
import java.util.Map;

@RestController
@RequestMapping("/api/user")
public class UserController {

    @Autowired
    private UserService userService;

    @GetMapping("/profile")
    public ResponseEntity<AuthResponse.UserDto> getProfile(Authentication authentication) {
        try {
            User user = (User) authentication.getPrincipal();
            User refreshedUser = userService.findById(user.getId());
            return ResponseEntity.ok(new AuthResponse.UserDto(refreshedUser));
        } catch (Exception e) {
            return ResponseEntity.internalServerError().build();
        }
    }

    @PutMapping("/profile")
    public ResponseEntity<AuthResponse.UserDto> updateProfile(
            @RequestBody Map<String, String> updates,
            Authentication authentication) {
        try {
            User user = (User) authentication.getPrincipal();
            
            String name = updates.get("name");
            String phone = updates.get("phone");
            
            User updatedUser = userService.updateProfile(user, name, phone);
            return ResponseEntity.ok(new AuthResponse.UserDto(updatedUser));
        } catch (Exception e) {
            return ResponseEntity.badRequest().build();
        }
    }

    @PostMapping("/add-funds")
    public ResponseEntity<AuthResponse.UserDto> addFunds(
            @RequestBody Map<String, Object> request,
            Authentication authentication) {
        try {
            User user = (User) authentication.getPrincipal();
            
            Object amountObj = request.get("amount");
            BigDecimal amount;
            
            if (amountObj instanceof Number) {
                amount = BigDecimal.valueOf(((Number) amountObj).doubleValue());
            } else if (amountObj instanceof String) {
                amount = new BigDecimal((String) amountObj);
            } else {
                return ResponseEntity.badRequest().build();
            }
            
            User updatedUser = userService.addFunds(user, amount);
            return ResponseEntity.ok(new AuthResponse.UserDto(updatedUser));
        } catch (Exception e) {
            return ResponseEntity.badRequest().build();
        }
    }
}