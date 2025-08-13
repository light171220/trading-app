package com.example.tradeapp.service;

import com.example.tradeapp.dto.PortfolioResponse;
import com.example.tradeapp.dto.TradeRequest;
import com.example.tradeapp.entity.Portfolio;
import com.example.tradeapp.entity.Stock;
import com.example.tradeapp.entity.Transaction;
import com.example.tradeapp.entity.User;
import com.example.tradeapp.exception.CustomExceptions;
import com.example.tradeapp.repository.PortfolioRepository;
import com.example.tradeapp.repository.TransactionRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.util.ArrayList;
import java.util.List;
import java.util.Optional;
import java.util.Random;
import java.util.stream.Collectors;

@Service
@Transactional
public class PortfolioService {

    @Autowired
    private PortfolioRepository portfolioRepository;

    @Autowired
    private TransactionRepository transactionRepository;

    @Autowired
    private UserService userService;

    @Autowired
    private StockService stockService;

    public PortfolioResponse getPortfolio(User user) {
        List<Portfolio> holdings = portfolioRepository.findByUserWithStock(user);
        
        PortfolioResponse response = new PortfolioResponse();
        response.setSummary(calculatePortfolioSummary(user, holdings));
        response.setHoldings(convertToHoldingDtos(holdings));
        response.setPerformanceHistory(generatePerformanceHistory(user));
        
        return response;
    }

    public PortfolioResponse.PortfolioSummary getPortfolioSummary(User user) {
        List<Portfolio> holdings = portfolioRepository.findByUserWithStock(user);
        return calculatePortfolioSummary(user, holdings);
    }

    public Transaction buyStock(User user, TradeRequest request) {
        Stock stock = stockService.findById(request.getStockId());
        BigDecimal totalAmount = request.getPrice().multiply(BigDecimal.valueOf(request.getQuantity()));
        
        if (user.getBalance().compareTo(totalAmount) < 0) {
            throw new CustomExceptions.InsufficientFundsException("Insufficient funds for this purchase");
        }
        
        userService.deductBalance(user, totalAmount);
        
        Optional<Portfolio> existingHolding = portfolioRepository.findByUserAndStock(user, stock);
        
        if (existingHolding.isPresent()) {
            Portfolio holding = existingHolding.get();
            BigDecimal newTotalInvested = holding.getTotalInvested().add(totalAmount);
            Integer newQuantity = holding.getQuantity() + request.getQuantity();
            BigDecimal newAvgPrice = newTotalInvested.divide(BigDecimal.valueOf(newQuantity), 2, BigDecimal.ROUND_HALF_UP);
            
            holding.setQuantity(newQuantity);
            holding.setAvgPrice(newAvgPrice);
            holding.setTotalInvested(newTotalInvested);
            
            portfolioRepository.save(holding);
        } else {
            Portfolio newHolding = new Portfolio();
            newHolding.setUser(user);
            newHolding.setStock(stock);
            newHolding.setQuantity(request.getQuantity());
            newHolding.setAvgPrice(request.getPrice());
            newHolding.setTotalInvested(totalAmount);
            
            portfolioRepository.save(newHolding);
        }
        
        Transaction transaction = new Transaction();
        transaction.setUser(user);
        transaction.setStock(stock);
        transaction.setTransactionType(Transaction.TransactionType.BUY);
        transaction.setQuantity(request.getQuantity());
        transaction.setPrice(request.getPrice());
        transaction.setTotalAmount(totalAmount);
        
        return transactionRepository.save(transaction);
    }

    public Transaction sellStock(User user, TradeRequest request) {
        Stock stock = stockService.findById(request.getStockId());
        
        Portfolio holding = portfolioRepository.findByUserAndStock(user, stock)
                .orElseThrow(() -> new CustomExceptions.InsufficientSharesException("No shares found for this stock"));
        
        if (holding.getQuantity() < request.getQuantity()) {
            throw new CustomExceptions.InsufficientSharesException("Insufficient shares to sell");
        }
        
        BigDecimal totalAmount = request.getPrice().multiply(BigDecimal.valueOf(request.getQuantity()));
        userService.addBalance(user, totalAmount);
        
        if (holding.getQuantity().equals(request.getQuantity())) {
            portfolioRepository.delete(holding);
        } else {
            BigDecimal soldInvestment = holding.getAvgPrice().multiply(BigDecimal.valueOf(request.getQuantity()));
            holding.setQuantity(holding.getQuantity() - request.getQuantity());
            holding.setTotalInvested(holding.getTotalInvested().subtract(soldInvestment));
            portfolioRepository.save(holding);
        }
        
        Transaction transaction = new Transaction();
        transaction.setUser(user);
        transaction.setStock(stock);
        transaction.setTransactionType(Transaction.TransactionType.SELL);
        transaction.setQuantity(request.getQuantity());
        transaction.setPrice(request.getPrice());
        transaction.setTotalAmount(totalAmount);
        
        return transactionRepository.save(transaction);
    }

    private PortfolioResponse.PortfolioSummary calculatePortfolioSummary(User user, List<Portfolio> holdings) {
        PortfolioResponse.PortfolioSummary summary = new PortfolioResponse.PortfolioSummary();
        
        BigDecimal portfolioValue = holdings.stream()
                .map(h -> h.getStock().getCurrentPrice().multiply(BigDecimal.valueOf(h.getQuantity())))
                .reduce(BigDecimal.ZERO, BigDecimal::add);
        
        BigDecimal totalInvested = holdings.stream()
                .map(Portfolio::getTotalInvested)
                .reduce(BigDecimal.ZERO, BigDecimal::add);
        
        summary.setPortfolioValue(portfolioValue);
        summary.setCurrentValue(portfolioValue);
        summary.setTotalInvested(totalInvested);
        summary.setAvailableBalance(user.getBalance());
        summary.setDayChange(BigDecimal.ZERO);
        summary.setDayChangePercent(BigDecimal.ZERO);
        
        return summary;
    }

    private List<PortfolioResponse.HoldingDto> convertToHoldingDtos(List<Portfolio> holdings) {
        return holdings.stream().map(holding -> {
            PortfolioResponse.HoldingDto dto = new PortfolioResponse.HoldingDto();
            dto.setId(holding.getId());
            dto.setStockId(holding.getStock().getId());
            dto.setSymbol(holding.getStock().getSymbol());
            dto.setName(holding.getStock().getName());
            dto.setSector(holding.getStock().getSector());
            dto.setQuantity(holding.getQuantity());
            dto.setAvgPrice(holding.getAvgPrice());
            dto.setCurrentPrice(holding.getStock().getCurrentPrice());
            dto.setDayChangePercent(holding.getStock().getDayChangePercent());
            return dto;
        }).collect(Collectors.toList());
    }

    private List<PortfolioResponse.PerformanceData> generatePerformanceHistory(User user) {
        List<PortfolioResponse.PerformanceData> history = new ArrayList<>();
        Random random = new Random();
        
        BigDecimal baseValue = BigDecimal.valueOf(45000);
        LocalDate startDate = LocalDate.now().minusDays(30);
        
        for (int i = 0; i <= 30; i++) {
            LocalDate date = startDate.plusDays(i);
            double variation = (random.nextDouble() - 0.5) * 0.05;
            BigDecimal value = baseValue.multiply(BigDecimal.valueOf(1 + variation));
            
            history.add(new PortfolioResponse.PerformanceData(
                date.toString(),
                value.setScale(2, BigDecimal.ROUND_HALF_UP)
            ));
        }
        
        return history;
    }
}