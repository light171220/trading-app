package com.example.tradeapp.service;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.cache.annotation.Cacheable;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestTemplate;

import java.util.Map;

@Service
public class ExternalApiService {

    @Value("${external.api.alpha-vantage.key}")
    private String alphaVantageKey;

    @Value("${external.api.alpha-vantage.url}")
    private String alphaVantageUrl;

    private final RestTemplate restTemplate = new RestTemplate();

    @Cacheable(value = "stockData", key = "#symbol")
    public Map<String, Object> getStockData(String symbol) {
        try {
            String url = String.format("%s?function=GLOBAL_QUOTE&symbol=%s&apikey=%s", 
                                     alphaVantageUrl, symbol, alphaVantageKey);
            return restTemplate.getForObject(url, Map.class);
        } catch (Exception e) {
            return null;
        }
    }

    @Cacheable(value = "stockChart", key = "#symbol + '_' + #period")
    public Map<String, Object> getStockChart(String symbol, String period) {
        try {
            String function = switch (period) {
                case "1d" -> "TIME_SERIES_INTRADAY";
                case "7d", "1m" -> "TIME_SERIES_DAILY";
                case "3m", "1y" -> "TIME_SERIES_WEEKLY";
                default -> "TIME_SERIES_DAILY";
            };
            
            String url = String.format("%s?function=%s&symbol=%s&apikey=%s", 
                                     alphaVantageUrl, function, symbol, alphaVantageKey);
            return restTemplate.getForObject(url, Map.class);
        } catch (Exception e) {
            return null;
        }
    }
}