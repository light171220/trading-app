package com.example.tradeapp.service;

import com.example.tradeapp.entity.User;
import com.example.tradeapp.repository.UserRepository;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

import java.math.BigDecimal;

@Component
public class DataInitializationService implements CommandLineRunner {

    private static final Logger logger = LoggerFactory.getLogger(DataInitializationService.class);

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private StockService stockService;

    @Autowired
    private PasswordEncoder passwordEncoder;

    @Override
    public void run(String... args) throws Exception {
        logger.info("🚀 Starting data initialization process...");
        
        try {
            initializeAdminUser();
            stockService.initializeSampleData();
            logger.info("✅ Data initialization completed successfully");
        } catch (Exception e) {
            logger.error("❌ Critical error during data initialization: {}", e.getMessage(), e);
            throw e; // Re-throw to stop application startup if initialization fails
        }
    }

    private void initializeAdminUser() {
        logger.info("🔧 Initializing admin user...");
        
        try {
            String adminEmail = "admin@tradeapp.com";
            String adminPassword = "password";
            
            logger.debug("Checking if admin user exists with email: {}", adminEmail);
            
            if (!userRepository.existsByEmail(adminEmail)) {
                logger.info("👤 Creating new admin user...");
                
                User admin = new User();
                admin.setName("Admin User");
                admin.setEmail(adminEmail);
                admin.setPhone("+1234567890");
                admin.setBalance(BigDecimal.valueOf(50000.00));
                
                // Encode the password
                logger.debug("🔐 Encoding password for admin user...");
                String encodedPassword = passwordEncoder.encode(adminPassword);
                admin.setPassword(encodedPassword);
                logger.debug("✅ Password encoded successfully");
                
                // Save user
                logger.debug("💾 Saving admin user to database...");
                User savedUser = userRepository.save(admin);
                logger.info("✅ Admin user created successfully:");
                logger.info("   - ID: {}", savedUser.getId());
                logger.info("   - Email: {}", savedUser.getEmail());
                logger.info("   - Name: {}", savedUser.getName());
                logger.info("   - Balance: ${}", savedUser.getBalance());
                logger.info("   - Phone: {}", savedUser.getPhone());
                
                // Verify the user was saved correctly
                logger.debug("🔍 Verifying admin user in database...");
                User verifyUser = userRepository.findByEmail(adminEmail).orElse(null);
                if (verifyUser != null) {
                    logger.info("✅ Admin user verification successful - User exists in database");
                    logger.debug("   - Verified ID: {}", verifyUser.getId());
                    logger.debug("   - Verified Email: {}", verifyUser.getEmail());
                } else {
                    logger.error("❌ CRITICAL: Admin user not found after creation!");
                    throw new RuntimeException("Admin user verification failed");
                }
                
                // Test password encoding
                logger.debug("🔐 Testing password encoding...");
                boolean passwordMatches = passwordEncoder.matches(adminPassword, savedUser.getPassword());
                if (passwordMatches) {
                    logger.info("✅ Password encoding verification successful");
                } else {
                    logger.error("❌ CRITICAL: Password encoding verification failed!");
                    throw new RuntimeException("Password encoding verification failed");
                }
                
            } else {
                logger.info("👤 Admin user already exists, skipping creation");
                User existingUser = userRepository.findByEmail(adminEmail).orElse(null);
                if (existingUser != null) {
                    logger.info("📋 Existing admin user details:");
                    logger.info("   - ID: {}", existingUser.getId());
                    logger.info("   - Email: {}", existingUser.getEmail());
                    logger.info("   - Name: {}", existingUser.getName());
                    logger.info("   - Balance: ${}", existingUser.getBalance());
                    logger.info("   - Phone: {}", existingUser.getPhone());
                    
                    // Test password for existing user
                    logger.debug("🔐 Testing existing user password...");
                    boolean passwordMatches = passwordEncoder.matches(adminPassword, existingUser.getPassword());
                    if (passwordMatches) {
                        logger.info("✅ Existing user password verification successful");
                    } else {
                        logger.warn("⚠️ Existing user password verification failed - password may have been changed");
                    }
                } else {
                    logger.error("❌ CRITICAL: existsByEmail returned true but findByEmail returned null!");
                    throw new RuntimeException("Database inconsistency detected");
                }
            }
            
            // Final verification
            logger.info("🔍 Final admin user verification...");
            long userCount = userRepository.count();
            logger.info("✅ Total users in database: {}", userCount);
            
            if (userCount > 0) {
                logger.info("✅ Admin user initialization completed successfully");
            } else {
                logger.error("❌ CRITICAL: No users found in database after initialization!");
                throw new RuntimeException("User initialization verification failed");
            }
            
        } catch (Exception e) {
            logger.error("❌ Error during admin user initialization: {}", e.getMessage(), e);
            logger.error("💡 Troubleshooting tips:");
            logger.error("   1. Check database connection");
            logger.error("   2. Verify userRepository is properly injected");
            logger.error("   3. Check passwordEncoder is working");
            logger.error("   4. Verify database schema is correct");
            throw new RuntimeException("Admin user initialization failed", e);
        }
    }
}