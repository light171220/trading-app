package com.example.tradeapp.service;

import com.example.tradeapp.entity.User;
import com.example.tradeapp.exception.CustomExceptions;
import com.example.tradeapp.repository.UserRepository;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;

@Service
@Transactional
public class UserService implements UserDetailsService {

    private static final Logger logger = LoggerFactory.getLogger(UserService.class);

    @Autowired
    private UserRepository userRepository;

    @Override
    public UserDetails loadUserByUsername(String email) throws UsernameNotFoundException {
        logger.debug("Loading user by email: {}", email);
        
        try {
            User user = userRepository.findByEmail(email).orElse(null);
            
            if (user == null) {
                logger.warn("User not found for email: {}", email);
                throw new UsernameNotFoundException("User not found: " + email);
            }
            
            logger.debug("User loaded successfully - ID: {}, Email: {}", user.getId(), user.getEmail());
            return user;
            
        } catch (UsernameNotFoundException e) {
            logger.error("UsernameNotFoundException for email: {}", email);
            throw e;
        } catch (Exception e) {
            logger.error("Unexpected error loading user by email: {} - Error: {}", email, e.getMessage(), e);
            throw new UsernameNotFoundException("Error loading user: " + email, e);
        }
    }

    public User findById(Long id) {
        logger.debug("Finding user by ID: {}", id);
        
        try {
            User user = userRepository.findById(id).orElse(null);
            
            if (user == null) {
                logger.warn("User not found for ID: {}", id);
                throw new CustomExceptions.UserNotFoundException("User not found");
            }
            
            logger.debug("User found by ID: {} - Email: {}", id, user.getEmail());
            return user;
            
        } catch (CustomExceptions.UserNotFoundException e) {
            logger.error("UserNotFoundException for ID: {}", id);
            throw e;
        } catch (Exception e) {
            logger.error("Unexpected error finding user by ID: {} - Error: {}", id, e.getMessage(), e);
            throw new CustomExceptions.UserNotFoundException("Error finding user");
        }
    }

    public User findByEmail(String email) {
        logger.debug("Finding user by email: {}", email);
        
        try {
            User user = userRepository.findByEmail(email).orElse(null);
            
            if (user == null) {
                logger.warn("User not found for email: {}", email);
                throw new CustomExceptions.UserNotFoundException("User not found");
            }
            
            logger.debug("User found by email: {} - ID: {}", email, user.getId());
            return user;
            
        } catch (CustomExceptions.UserNotFoundException e) {
            logger.error("UserNotFoundException for email: {}", email);
            throw e;
        } catch (Exception e) {
            logger.error("Unexpected error finding user by email: {} - Error: {}", email, e.getMessage(), e);
            throw new CustomExceptions.UserNotFoundException("Error finding user");
        }
    }

    public User updateProfile(User user, String name, String phone) {
        logger.info("Updating profile for user ID: {}", user.getId());
        logger.debug("Profile update details - Name: {}, Phone: {}", name, phone);
        
        try {
            user.setName(name);
            user.setPhone(phone);
            
            User updatedUser = userRepository.save(user);
            logger.info("Profile updated successfully for user ID: {}", user.getId());
            return updatedUser;
            
        } catch (Exception e) {
            logger.error("Error updating profile for user ID: {} - Error: {}", user.getId(), e.getMessage(), e);
            throw new RuntimeException("Failed to update profile", e);
        }
    }

    public User addFunds(User user, BigDecimal amount) {
        logger.info("Adding funds for user ID: {} - Amount: {}", user.getId(), amount);
        
        try {
            if (amount.compareTo(BigDecimal.ZERO) <= 0) {
                logger.warn("Invalid amount for adding funds - User ID: {}, Amount: {}", user.getId(), amount);
                throw new CustomExceptions.InvalidAmountException("Amount must be positive");
            }
            
            BigDecimal previousBalance = user.getBalance();
            user.setBalance(user.getBalance().add(amount));
            
            User updatedUser = userRepository.save(user);
            logger.info("Funds added successfully for user ID: {} - Previous: {}, New: {}", 
                       user.getId(), previousBalance, updatedUser.getBalance());
            return updatedUser;
            
        } catch (CustomExceptions.InvalidAmountException e) {
            logger.error("InvalidAmountException for user ID: {} - Amount: {}", user.getId(), amount);
            throw e;
        } catch (Exception e) {
            logger.error("Error adding funds for user ID: {} - Amount: {} - Error: {}", 
                        user.getId(), amount, e.getMessage(), e);
            throw new RuntimeException("Failed to add funds", e);
        }
    }

    public User deductBalance(User user, BigDecimal amount) {
        logger.info("Deducting balance for user ID: {} - Amount: {}", user.getId(), amount);
        
        try {
            if (user.getBalance().compareTo(amount) < 0) {
                logger.warn("Insufficient balance for user ID: {} - Current: {}, Required: {}", 
                           user.getId(), user.getBalance(), amount);
                throw new CustomExceptions.InsufficientFundsException("Insufficient balance");
            }
            
            BigDecimal previousBalance = user.getBalance();
            user.setBalance(user.getBalance().subtract(amount));
            
            User updatedUser = userRepository.save(user);
            logger.info("Balance deducted successfully for user ID: {} - Previous: {}, New: {}", 
                       user.getId(), previousBalance, updatedUser.getBalance());
            return updatedUser;
            
        } catch (CustomExceptions.InsufficientFundsException e) {
            logger.error("InsufficientFundsException for user ID: {} - Balance: {}, Required: {}", 
                        user.getId(), user.getBalance(), amount);
            throw e;
        } catch (Exception e) {
            logger.error("Error deducting balance for user ID: {} - Amount: {} - Error: {}", 
                        user.getId(), amount, e.getMessage(), e);
            throw new RuntimeException("Failed to deduct balance", e);
        }
    }

    public User addBalance(User user, BigDecimal amount) {
        logger.info("Adding balance for user ID: {} - Amount: {}", user.getId(), amount);
        
        try {
            BigDecimal previousBalance = user.getBalance();
            user.setBalance(user.getBalance().add(amount));
            
            User updatedUser = userRepository.save(user);
            logger.info("Balance added successfully for user ID: {} - Previous: {}, New: {}", 
                       user.getId(), previousBalance, updatedUser.getBalance());
            return updatedUser;
            
        } catch (Exception e) {
            logger.error("Error adding balance for user ID: {} - Amount: {} - Error: {}", 
                        user.getId(), amount, e.getMessage(), e);
            throw new RuntimeException("Failed to add balance", e);
        }
    }
}