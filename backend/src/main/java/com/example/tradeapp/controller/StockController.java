package com.example.tradeapp.controller;

import com.example.tradeapp.dto.StockResponse;
import com.example.tradeapp.service.StockService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.Parameter;
import io.swagger.v3.oas.annotations.media.Content;
import io.swagger.v3.oas.annotations.media.Schema;
import io.swagger.v3.oas.annotations.responses.ApiResponse;
import io.swagger.v3.oas.annotations.responses.ApiResponses;
import io.swagger.v3.oas.annotations.security.SecurityRequirement;
import io.swagger.v3.oas.annotations.tags.Tag;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/stocks")
@Tag(name = "Stocks", description = "Stock market data and information endpoints")
@SecurityRequirement(name = "Bearer Authentication")
public class StockController {

    @Autowired
    private StockService stockService;

    @GetMapping
    @Operation(
        summary = "Get all stocks",
        description = "Retrieve all available stocks with optional search and sector filtering"
    )
    @ApiResponses(value = {
        @ApiResponse(
            responseCode = "200",
            description = "Successfully retrieved stocks",
            content = @Content(
                mediaType = "application/json",
                schema = @Schema(implementation = StockResponse.class)
            )
        ),
        @ApiResponse(
            responseCode = "401",
            description = "Unauthorized - JWT token required"
        ),
        @ApiResponse(
            responseCode = "500",
            description = "Internal server error"
        )
    })
    public ResponseEntity<List<StockResponse>> getAllStocks(
            @Parameter(description = "Search term for stock name or symbol")
            @RequestParam(required = false) String search,
            @Parameter(description = "Filter by sector", example = "Technology")
            @RequestParam(required = false) String sector) {
        
        try {
            List<StockResponse> stocks;
            
            if (search != null || sector != null) {
                stocks = stockService.searchStocks(search, sector);
            } else {
                stocks = stockService.getAllStocks();
            }
            
            return ResponseEntity.ok(stocks);
        } catch (Exception e) {
            return ResponseEntity.internalServerError().build();
        }
    }

    @GetMapping("/{symbol}")
    @Operation(
        summary = "Get stock by symbol",
        description = "Retrieve detailed information for a specific stock by its symbol"
    )
    @ApiResponses(value = {
        @ApiResponse(
            responseCode = "200",
            description = "Stock found",
            content = @Content(
                mediaType = "application/json",
                schema = @Schema(implementation = StockResponse.class)
            )
        ),
        @ApiResponse(
            responseCode = "404",
            description = "Stock not found"
        ),
        @ApiResponse(
            responseCode = "401",
            description = "Unauthorized - JWT token required"
        )
    })
    public ResponseEntity<StockResponse> getStockBySymbol(
            @Parameter(description = "Stock symbol", example = "AAPL")
            @PathVariable String symbol) {
        try {
            StockResponse stock = stockService.getStockBySymbol(symbol);
            return ResponseEntity.ok(stock);
        } catch (Exception e) {
            return ResponseEntity.notFound().build();
        }
    }

    @GetMapping("/{symbol}/chart")
    @Operation(
        summary = "Get stock price chart",
        description = "Retrieve historical price data for a stock in different time periods"
    )
    @ApiResponses(value = {
        @ApiResponse(
            responseCode = "200",
            description = "Chart data retrieved successfully"
        ),
        @ApiResponse(
            responseCode = "404",
            description = "Stock not found"
        ),
        @ApiResponse(
            responseCode = "401",
            description = "Unauthorized - JWT token required"
        )
    })
    public ResponseEntity<List<StockResponse.PriceHistory>> getStockChart(
            @Parameter(description = "Stock symbol", example = "AAPL")
            @PathVariable String symbol,
            @Parameter(
                description = "Time period for chart data",
                example = "7d",
                schema = @Schema(allowableValues = {"1d", "7d", "1m", "3m", "1y", "all"})
            )
            @RequestParam(defaultValue = "7d") String period) {
        
        try {
            List<StockResponse.PriceHistory> chartData = stockService.getStockChart(symbol, period);
            return ResponseEntity.ok(chartData);
        } catch (Exception e) {
            return ResponseEntity.notFound().build();
        }
    }
}