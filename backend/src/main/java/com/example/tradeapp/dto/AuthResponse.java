package com.example.tradeapp.dto;

import com.example.tradeapp.entity.User;

import java.math.BigDecimal;
import java.time.LocalDateTime;

public class AuthResponse {
    
    private String token;
    private String type = "Bearer";
    private UserDto user;
    
    public AuthResponse(String token, User user) {
        this.token = token;
        this.user = new UserDto(user);
    }
    
    public String getToken() {
        return token;
    }
    
    public void setToken(String token) {
        this.token = token;
    }
    
    public String getType() {
        return type;
    }
    
    public void setType(String type) {
        this.type = type;
    }
    
    public UserDto getUser() {
        return user;
    }
    
    public void setUser(UserDto user) {
        this.user = user;
    }
    
    public static class UserDto {
        private Long id;
        private String name;
        private String email;
        private String phone;
        private BigDecimal balance;
        private LocalDateTime joinedDate;
        
        public UserDto(User user) {
            this.id = user.getId();
            this.name = user.getName();
            this.email = user.getEmail();
            this.phone = user.getPhone();
            this.balance = user.getBalance();
            this.joinedDate = user.getCreatedAt();
        }
        
        public Long getId() {
            return id;
        }
        
        public void setId(Long id) {
            this.id = id;
        }
        
        public String getName() {
            return name;
        }
        
        public void setName(String name) {
            this.name = name;
        }
        
        public String getEmail() {
            return email;
        }
        
        public void setEmail(String email) {
            this.email = email;
        }
        
        public String getPhone() {
            return phone;
        }
        
        public void setPhone(String phone) {
            this.phone = phone;
        }
        
        public BigDecimal getBalance() {
            return balance;
        }
        
        public void setBalance(BigDecimal balance) {
            this.balance = balance;
        }
        
        public LocalDateTime getJoinedDate() {
            return joinedDate;
        }
        
        public void setJoinedDate(LocalDateTime joinedDate) {
            this.joinedDate = joinedDate;
        }
    }
}