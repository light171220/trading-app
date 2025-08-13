package com.example.tradeapp.service;

import com.example.tradeapp.dto.StockResponse;
import com.example.tradeapp.entity.Stock;
import com.example.tradeapp.exception.CustomExceptions;
import com.example.tradeapp.repository.StockRepository;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.cache.annotation.Cacheable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.util.ArrayList;
import java.util.List;
import java.util.Random;
import java.util.stream.Collectors;

@Service
@Transactional
public class StockService {

    private static final Logger logger = LoggerFactory.getLogger(StockService.class);

    @Autowired
    private StockRepository stockRepository;

    @Autowired
    private ExternalApiService externalApiService;

    @Cacheable("stocks")
    public List<StockResponse> getAllStocks() {
        logger.info("Fetching all stocks from database");
        
        try {
            List<Stock> stocks = stockRepository.findAll();
            logger.info("Retrieved {} stocks from database", stocks.size());
            
            if (stocks.isEmpty()) {
                logger.warn("No stocks found in database, initializing sample data");
                initializeSampleData();
                stocks = stockRepository.findAll();
            }
            
            List<StockResponse> responses = stocks.stream()
                    .map(this::convertToStockResponse)
                    .collect(Collectors.toList());
            
            logger.debug("Converted {} stocks to response DTOs", responses.size());
            return responses;
            
        } catch (Exception e) {
            logger.error("Error fetching stocks: {}", e.getMessage(), e);
            throw new RuntimeException("Error fetching stocks: " + e.getMessage());
        }
    }

    public List<StockResponse> searchStocks(String search, String sector) {
        logger.info("Searching stocks - Search: '{}', Sector: '{}'", search, sector);
        
        try {
            List<Stock> stocks;
            
            if (search != null && !search.trim().isEmpty() && sector != null && !sector.trim().isEmpty()) {
                logger.debug("Searching by both search term and sector");
                stocks = stockRepository.findBySearchAndSector(search.trim(), sector);
            } else if (search != null && !search.trim().isEmpty()) {
                logger.debug("Searching by search term only: '{}'", search.trim());
                stocks = stockRepository.findByNameOrSymbolContainingIgnoreCase(search.trim());
            } else if (sector != null && !sector.trim().isEmpty()) {
                logger.debug("Filtering by sector only: '{}'", sector);
                stocks = stockRepository.findBySector(sector);
            } else {
                logger.debug("No filters applied, returning all stocks");
                stocks = stockRepository.findAll();
            }
            
            logger.info("Search completed - Found {} stocks", stocks.size());
            
            return stocks.stream()
                    .map(this::convertToStockResponse)
                    .collect(Collectors.toList());
                    
        } catch (Exception e) {
            logger.error("Error searching stocks: {}", e.getMessage(), e);
            throw new RuntimeException("Error searching stocks: " + e.getMessage());
        }
    }

    public StockResponse getStockBySymbol(String symbol) {
        logger.info("Fetching stock by symbol: {}", symbol);
        
        try {
            Stock stock = stockRepository.findBySymbol(symbol).orElse(null);
            
            if (stock == null) {
                logger.warn("Stock not found for symbol: {}", symbol);
                throw new CustomExceptions.StockNotFoundException("Stock not found: " + symbol);
            }
            
            logger.info("Stock found - Symbol: {}, Name: {}, Price: ${}", 
                       stock.getSymbol(), stock.getName(), stock.getCurrentPrice());
            
            return convertToStockResponse(stock);
            
        } catch (CustomExceptions.StockNotFoundException e) {
            logger.error("StockNotFoundException for symbol: {}", symbol);
            throw e;
        } catch (Exception e) {
            logger.error("Error fetching stock by symbol: {} - Error: {}", symbol, e.getMessage(), e);
            throw new RuntimeException("Error fetching stock", e);
        }
    }

    public Stock findById(Long id) {
        logger.debug("Finding stock by ID: {}", id);
        
        try {
            Stock stock = stockRepository.findById(id).orElse(null);
            
            if (stock == null) {
                logger.warn("Stock not found for ID: {}", id);
                throw new CustomExceptions.StockNotFoundException("Stock not found");
            }
            
            logger.debug("Stock found by ID: {} - Symbol: {}", id, stock.getSymbol());
            return stock;
            
        } catch (CustomExceptions.StockNotFoundException e) {
            logger.error("StockNotFoundException for ID: {}", id);
            throw e;
        } catch (Exception e) {
            logger.error("Error finding stock by ID: {} - Error: {}", id, e.getMessage(), e);
            throw new CustomExceptions.StockNotFoundException("Error finding stock");
        }
    }

    public List<StockResponse.PriceHistory> getStockChart(String symbol, String period) {
        logger.info("Generating stock chart for symbol: {}, period: {}", symbol, period);
        
        try {
            Stock stock = stockRepository.findBySymbol(symbol).orElse(null);
            
            if (stock == null) {
                logger.warn("Stock not found for chart: {}", symbol);
                throw new CustomExceptions.StockNotFoundException("Stock not found: " + symbol);
            }
            
            List<StockResponse.PriceHistory> chartData = generateMockPriceHistory(stock, period);
            logger.info("Generated {} data points for chart: {} ({})", chartData.size(), symbol, period);
            
            return chartData;
            
        } catch (CustomExceptions.StockNotFoundException e) {
            logger.error("StockNotFoundException for chart: {}", symbol);
            throw e;
        } catch (Exception e) {
            logger.error("Error generating chart for symbol: {} - Error: {}", symbol, e.getMessage(), e);
            throw new RuntimeException("Error generating chart", e);
        }
    }

    private StockResponse convertToStockResponse(Stock stock) {
        logger.debug("Converting stock to response DTO: {}", stock.getSymbol());
        
        try {
            StockResponse response = new StockResponse(stock);
            response.setPriceHistory(generateMockPriceHistory(stock, "7d"));
            logger.debug("Converted stock: {} with {} price history points", 
                        stock.getSymbol(), response.getPriceHistory().size());
            return response;
        } catch (Exception e) {
            logger.error("Error converting stock to response: {} - Error: {}", stock.getSymbol(), e.getMessage(), e);
            throw new RuntimeException("Error converting stock", e);
        }
    }

    private List<StockResponse.PriceHistory> generateMockPriceHistory(Stock stock, String period) {
        logger.debug("Generating mock price history for: {} ({})", stock.getSymbol(), period);
        
        try {
            List<StockResponse.PriceHistory> history = new ArrayList<>();
            Random random = new Random();
            
            int days = switch (period) {
                case "1d" -> 1;
                case "7d" -> 7;
                case "1m" -> 30;
                case "3m" -> 90;
                case "1y" -> 365;
                default -> 7;
            };
            
            BigDecimal basePrice = stock.getCurrentPrice();
            LocalDate startDate = LocalDate.now().minusDays(days);
            
            for (int i = 0; i <= days; i++) {
                LocalDate date = startDate.plusDays(i);
                double variation = (random.nextDouble() - 0.5) * 0.1;
                BigDecimal price = basePrice.multiply(BigDecimal.valueOf(1 + variation));
                
                history.add(new StockResponse.PriceHistory(
                    date.toString(),
                    price.setScale(2, BigDecimal.ROUND_HALF_UP)
                ));
            }
            
            logger.debug("Generated {} price history points for: {}", history.size(), stock.getSymbol());
            return history;
            
        } catch (Exception e) {
            logger.error("Error generating price history for: {} - Error: {}", stock.getSymbol(), e.getMessage(), e);
            return new ArrayList<>();
        }
    }

    public void initializeSampleData() {
        logger.info("Initializing sample stock data...");
        
        try {
            long stockCount = stockRepository.count();
            logger.info("Current stocks in database: {}", stockCount);
            
            if (stockCount == 0) {
                logger.info("Creating sample stock data...");
                List<Stock> sampleStocks = createSampleStocks();
                stockRepository.saveAll(sampleStocks);
                logger.info("Sample stock data initialized successfully - Created {} stocks", sampleStocks.size());
            } else {
                logger.info("Stock data already exists, skipping initialization");
            }
            
        } catch (Exception e) {
            logger.error("Error initializing sample data: {}", e.getMessage(), e);
            throw new RuntimeException("Sample data initialization failed", e);
        }
    }

    private List<Stock> createSampleStocks() {
        logger.debug("Creating sample stock entities...");
        
        List<Stock> stocks = new ArrayList<>();
        Random random = new Random();
        
        Object[][] stockData = {
            {"AAPL", "Apple Inc.", "Technology", 175.43},
            {"GOOGL", "Alphabet Inc.", "Technology", 2847.52},
            {"MSFT", "Microsoft Corporation", "Technology", 378.85},
            {"AMZN", "Amazon.com Inc.", "Consumer Discretionary", 145.86},
            {"TSLA", "Tesla Inc.", "Consumer Discretionary", 248.42},
            {"META", "Meta Platforms Inc.", "Communication Services", 331.79},
            {"NVDA", "NVIDIA Corporation", "Technology", 739.27},
            {"JPM", "JPMorgan Chase & Co.", "Financials", 169.47},
            {"JNJ", "Johnson & Johnson", "Healthcare", 157.89},
            {"V", "Visa Inc.", "Financials", 241.33}
        };
        
        for (Object[] data : stockData) {
            try {
                Stock stock = new Stock();
                stock.setSymbol((String) data[0]);
                stock.setName((String) data[1]);
                stock.setSector((String) data[2]);
                
                BigDecimal basePrice = BigDecimal.valueOf((Double) data[3]);
                double changePercent = (random.nextDouble() - 0.5) * 10;
                BigDecimal currentPrice = basePrice.multiply(BigDecimal.valueOf(1 + changePercent / 100));
                BigDecimal dayChange = currentPrice.subtract(basePrice);
                
                stock.setCurrentPrice(currentPrice.setScale(2, BigDecimal.ROUND_HALF_UP));
                stock.setDayChange(dayChange.setScale(2, BigDecimal.ROUND_HALF_UP));
                stock.setDayChangePercent(BigDecimal.valueOf(changePercent).setScale(2, BigDecimal.ROUND_HALF_UP));
                
                if (stock.getCurrentPrice() == null) {
                    stock.setCurrentPrice(basePrice);
                }
                if (stock.getDayChange() == null) {
                    stock.setDayChange(BigDecimal.ZERO);
                }
                if (stock.getDayChangePercent() == null) {
                    stock.setDayChangePercent(BigDecimal.ZERO);
                }
                
                stocks.add(stock);
                logger.debug("Created stock: {} - ${} ({}%)", 
                           stock.getSymbol(), stock.getCurrentPrice(), stock.getDayChangePercent());
                
            } catch (Exception e) {
                logger.error("Error creating stock for data: {} - Error: {}", data[0], e.getMessage(), e);
            }
        }
        
        logger.info("Created {} sample stock entities", stocks.size());
        return stocks;
    }
}