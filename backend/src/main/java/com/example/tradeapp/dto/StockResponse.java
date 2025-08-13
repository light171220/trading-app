package com.example.tradeapp.dto;

import com.example.tradeapp.entity.Stock;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.List;

public class StockResponse {
    
    private Long id;
    private String symbol;
    private String name;
    private String sector;
    private BigDecimal price;
    private BigDecimal change;
    private BigDecimal changePercent;
    private LocalDateTime lastUpdated;
    private List<PriceHistory> priceHistory;
    
    public StockResponse(Stock stock) {
        this.id = stock.getId();
        this.symbol = stock.getSymbol();
        this.name = stock.getName();
        this.sector = stock.getSector();
        this.price = stock.getCurrentPrice();
        this.change = stock.getDayChange();
        this.changePercent = stock.getDayChangePercent();
        this.lastUpdated = stock.getLastUpdated();
    }
    
    public Long getId() {
        return id;
    }
    
    public void setId(Long id) {
        this.id = id;
    }
    
    public String getSymbol() {
        return symbol;
    }
    
    public void setSymbol(String symbol) {
        this.symbol = symbol;
    }
    
    public String getName() {
        return name;
    }
    
    public void setName(String name) {
        this.name = name;
    }
    
    public String getSector() {
        return sector;
    }
    
    public void setSector(String sector) {
        this.sector = sector;
    }
    
    public BigDecimal getPrice() {
        return price;
    }
    
    public void setPrice(BigDecimal price) {
        this.price = price;
    }
    
    public BigDecimal getChange() {
        return change;
    }
    
    public void setChange(BigDecimal change) {
        this.change = change;
    }
    
    public BigDecimal getChangePercent() {
        return changePercent;
    }
    
    public void setChangePercent(BigDecimal changePercent) {
        this.changePercent = changePercent;
    }
    
    public LocalDateTime getLastUpdated() {
        return lastUpdated;
    }
    
    public void setLastUpdated(LocalDateTime lastUpdated) {
        this.lastUpdated = lastUpdated;
    }
    
    public List<PriceHistory> getPriceHistory() {
        return priceHistory;
    }
    
    public void setPriceHistory(List<PriceHistory> priceHistory) {
        this.priceHistory = priceHistory;
    }
    
    public static class PriceHistory {
        private String date;
        private BigDecimal price;
        
        public PriceHistory(String date, BigDecimal price) {
            this.date = date;
            this.price = price;
        }
        
        public String getDate() {
            return date;
        }
        
        public void setDate(String date) {
            this.date = date;
        }
        
        public BigDecimal getPrice() {
            return price;
        }
        
        public void setPrice(BigDecimal price) {
            this.price = price;
        }
    }
}