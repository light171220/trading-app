package com.example.tradeapp.dto;

import java.math.BigDecimal;
import java.util.List;

public class PortfolioResponse {
    
    private PortfolioSummary summary;
    private List<HoldingDto> holdings;
    private List<PerformanceData> performanceHistory;
    
    public PortfolioResponse() {}
    
    public PortfolioSummary getSummary() {
        return summary;
    }
    
    public void setSummary(PortfolioSummary summary) {
        this.summary = summary;
    }
    
    public List<HoldingDto> getHoldings() {
        return holdings;
    }
    
    public void setHoldings(List<HoldingDto> holdings) {
        this.holdings = holdings;
    }
    
    public List<PerformanceData> getPerformanceHistory() {
        return performanceHistory;
    }
    
    public void setPerformanceHistory(List<PerformanceData> performanceHistory) {
        this.performanceHistory = performanceHistory;
    }
    
    public static class PortfolioSummary {
        private BigDecimal portfolioValue;
        private BigDecimal totalInvested;
        private BigDecimal availableBalance;
        private BigDecimal dayChange;
        private BigDecimal dayChangePercent;
        private BigDecimal currentValue;
        
        public BigDecimal getPortfolioValue() {
            return portfolioValue;
        }
        
        public void setPortfolioValue(BigDecimal portfolioValue) {
            this.portfolioValue = portfolioValue;
        }
        
        public BigDecimal getTotalInvested() {
            return totalInvested;
        }
        
        public void setTotalInvested(BigDecimal totalInvested) {
            this.totalInvested = totalInvested;
        }
        
        public BigDecimal getAvailableBalance() {
            return availableBalance;
        }
        
        public void setAvailableBalance(BigDecimal availableBalance) {
            this.availableBalance = availableBalance;
        }
        
        public BigDecimal getDayChange() {
            return dayChange;
        }
        
        public void setDayChange(BigDecimal dayChange) {
            this.dayChange = dayChange;
        }
        
        public BigDecimal getDayChangePercent() {
            return dayChangePercent;
        }
        
        public void setDayChangePercent(BigDecimal dayChangePercent) {
            this.dayChangePercent = dayChangePercent;
        }
        
        public BigDecimal getCurrentValue() {
            return currentValue;
        }
        
        public void setCurrentValue(BigDecimal currentValue) {
            this.currentValue = currentValue;
        }
    }
    
    public static class HoldingDto {
        private Long id;
        private Long stockId;
        private String symbol;
        private String name;
        private String sector;
        private Integer quantity;
        private BigDecimal avgPrice;
        private BigDecimal currentPrice;
        private BigDecimal dayChangePercent;
        
        public Long getId() {
            return id;
        }
        
        public void setId(Long id) {
            this.id = id;
        }
        
        public Long getStockId() {
            return stockId;
        }
        
        public void setStockId(Long stockId) {
            this.stockId = stockId;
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
        
        public Integer getQuantity() {
            return quantity;
        }
        
        public void setQuantity(Integer quantity) {
            this.quantity = quantity;
        }
        
        public BigDecimal getAvgPrice() {
            return avgPrice;
        }
        
        public void setAvgPrice(BigDecimal avgPrice) {
            this.avgPrice = avgPrice;
        }
        
        public BigDecimal getCurrentPrice() {
            return currentPrice;
        }
        
        public void setCurrentPrice(BigDecimal currentPrice) {
            this.currentPrice = currentPrice;
        }
        
        public BigDecimal getDayChangePercent() {
            return dayChangePercent;
        }
        
        public void setDayChangePercent(BigDecimal dayChangePercent) {
            this.dayChangePercent = dayChangePercent;
        }
    }
    
    public static class PerformanceData {
        private String date;
        private BigDecimal value;
        
        public PerformanceData(String date, BigDecimal value) {
            this.date = date;
            this.value = value;
        }
        
        public String getDate() {
            return date;
        }
        
        public void setDate(String date) {
            this.date = date;
        }
        
        public BigDecimal getValue() {
            return value;
        }
        
        public void setValue(BigDecimal value) {
            this.value = value;
        }
    }
}