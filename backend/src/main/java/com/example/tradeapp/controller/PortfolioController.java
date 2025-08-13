package com.example.tradeapp.controller;

import com.example.tradeapp.dto.PortfolioResponse;
import com.example.tradeapp.dto.TradeRequest;
import com.example.tradeapp.entity.Transaction;
import com.example.tradeapp.entity.User;
import com.example.tradeapp.repository.TransactionRepository;
import com.example.tradeapp.service.PortfolioService;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api")
public class PortfolioController {

    @Autowired
    private PortfolioService portfolioService;

    @Autowired
    private TransactionRepository transactionRepository;

    @GetMapping("/portfolio")
    public ResponseEntity<PortfolioResponse> getPortfolio(Authentication authentication) {
        try {
            User user = (User) authentication.getPrincipal();
            PortfolioResponse portfolio = portfolioService.getPortfolio(user);
            return ResponseEntity.ok(portfolio);
        } catch (Exception e) {
            return ResponseEntity.internalServerError().build();
        }
    }

    @GetMapping("/portfolio/summary")
    public ResponseEntity<PortfolioResponse.PortfolioSummary> getPortfolioSummary(Authentication authentication) {
        try {
            User user = (User) authentication.getPrincipal();
            PortfolioResponse.PortfolioSummary summary = portfolioService.getPortfolioSummary(user);
            return ResponseEntity.ok(summary);
        } catch (Exception e) {
            return ResponseEntity.internalServerError().build();
        }
    }

    @PostMapping("/portfolio/buy")
    public ResponseEntity<Transaction> buyStock(
            @Valid @RequestBody TradeRequest request,
            Authentication authentication) {
        try {
            User user = (User) authentication.getPrincipal();
            Transaction transaction = portfolioService.buyStock(user, request);
            return ResponseEntity.ok(transaction);
        } catch (Exception e) {
            return ResponseEntity.badRequest().build();
        }
    }

    @PostMapping("/portfolio/sell")
    public ResponseEntity<Transaction> sellStock(
            @Valid @RequestBody TradeRequest request,
            Authentication authentication) {
        try {
            User user = (User) authentication.getPrincipal();
            Transaction transaction = portfolioService.sellStock(user, request);
            return ResponseEntity.ok(transaction);
        } catch (Exception e) {
            return ResponseEntity.badRequest().build();
        }
    }

    @GetMapping("/transactions")
    public ResponseEntity<List<Transaction>> getTransactions(Authentication authentication) {
        try {
            User user = (User) authentication.getPrincipal();
            List<Transaction> transactions = transactionRepository.findByUserWithStockOrderByTransactionDateDesc(user);
            return ResponseEntity.ok(transactions);
        } catch (Exception e) {
            return ResponseEntity.internalServerError().build();
        }
    }

    @GetMapping("/transactions/{id}")
    public ResponseEntity<Transaction> getTransaction(
            @PathVariable Long id,
            Authentication authentication) {
        try {
            User user = (User) authentication.getPrincipal();
            Transaction transaction = transactionRepository.findById(id)
                    .orElse(null);
            
            if (transaction == null || !transaction.getUser().getId().equals(user.getId())) {
                return ResponseEntity.notFound().build();
            }
            
            return ResponseEntity.ok(transaction);
        } catch (Exception e) {
            return ResponseEntity.internalServerError().build();
        }
    }
}