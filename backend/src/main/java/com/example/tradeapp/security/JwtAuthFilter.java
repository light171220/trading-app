package com.example.tradeapp.security;

import com.example.tradeapp.service.UserService;
import jakarta.servlet.FilterChain;
import jakarta.servlet.ServletException;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.web.authentication.WebAuthenticationDetailsSource;
import org.springframework.stereotype.Component;
import org.springframework.web.filter.OncePerRequestFilter;

import java.io.IOException;

@Component
public class JwtAuthFilter extends OncePerRequestFilter {

    private static final Logger logger = LoggerFactory.getLogger(JwtAuthFilter.class);

    @Autowired
    private JwtUtil jwtUtil;

    @Autowired
    private UserService userService;

    @Override
    protected void doFilterInternal(HttpServletRequest request, HttpServletResponse response, FilterChain filterChain)
            throws ServletException, IOException {

        String requestURI = request.getRequestURI();
        String method = request.getMethod();
        logger.debug("🔍 Processing request: {} {}", method, requestURI);

        final String authorizationHeader = request.getHeader("Authorization");
        logger.debug("📋 Authorization header present: {}", authorizationHeader != null);

        String username = null;
        String jwt = null;

        if (authorizationHeader != null && authorizationHeader.startsWith("Bearer ")) {
            jwt = authorizationHeader.substring(7);
            logger.debug("🎫 JWT token extracted from header (length: {})", jwt.length());
            
            try {
                username = jwtUtil.extractUsername(jwt);
                logger.debug("👤 Username extracted from JWT: {}", username);
            } catch (Exception e) {
                logger.warn("⚠️ JWT token extraction failed: {}", e.getMessage());
                logger.debug("🔍 JWT token details - First 20 chars: {}", 
                           jwt.length() > 20 ? jwt.substring(0, 20) + "..." : jwt);
            }
        } else {
            logger.debug("❌ No valid Authorization header found");
        }

        if (username != null && SecurityContextHolder.getContext().getAuthentication() == null) {
            logger.debug("🔐 Attempting to authenticate user: {}", username);
            
            try {
                UserDetails userDetails = userService.loadUserByUsername(username);
                logger.debug("✅ User details loaded for: {}", username);

                if (jwtUtil.validateToken(jwt, userDetails)) {
                    logger.debug("✅ JWT token validation successful for: {}", username);
                    
                    UsernamePasswordAuthenticationToken authToken =
                            new UsernamePasswordAuthenticationToken(userDetails, null, userDetails.getAuthorities());
                    authToken.setDetails(new WebAuthenticationDetailsSource().buildDetails(request));
                    SecurityContextHolder.getContext().setAuthentication(authToken);
                    
                    logger.info("🔓 User authenticated successfully: {}", username);
                } else {
                    logger.warn("❌ JWT token validation failed for: {}", username);
                }
            } catch (Exception e) {
                logger.error("❌ Authentication failed for user: {} - Error: {}", username, e.getMessage());
                logger.debug("🔍 Authentication error details", e);
            }
        } else {
            if (username == null) {
                logger.debug("⏭️ No username extracted from token, skipping authentication");
            } else {
                logger.debug("⏭️ User already authenticated: {}", 
                           SecurityContextHolder.getContext().getAuthentication().getName());
            }
        }

        logger.debug("🔄 Continuing filter chain for: {} {}", method, requestURI);
        filterChain.doFilter(request, response);
    }

    @Override
    protected boolean shouldNotFilter(HttpServletRequest request) throws ServletException {
        String path = request.getRequestURI();
        boolean shouldSkip = path.startsWith("/api/auth/") || 
                           path.startsWith("/swagger-ui/") || 
                           path.startsWith("/v3/api-docs") ||
                           path.startsWith("/actuator/health");
        
        if (shouldSkip) {
            logger.debug("⏭️ Skipping JWT filter for public path: {}", path);
        }
        
        return shouldSkip;
    }
}