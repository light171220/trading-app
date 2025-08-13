package com.example.tradeapp.repository;

import com.example.tradeapp.entity.Stock;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface StockRepository extends JpaRepository<Stock, Long> {
    Optional<Stock> findBySymbol(String symbol);
    
    List<Stock> findBySector(String sector);
    
    @Query("SELECT s FROM Stock s WHERE " +
           "LOWER(s.name) LIKE LOWER(CONCAT('%', :search, '%')) OR " +
           "LOWER(s.symbol) LIKE LOWER(CONCAT('%', :search, '%'))")
    List<Stock> findByNameOrSymbolContainingIgnoreCase(@Param("search") String search);
    
    @Query("SELECT s FROM Stock s WHERE " +
           "(LOWER(s.name) LIKE LOWER(CONCAT('%', :search, '%')) OR " +
           "LOWER(s.symbol) LIKE LOWER(CONCAT('%', :search, '%'))) AND " +
           "(:sector IS NULL OR s.sector = :sector)")
    List<Stock> findBySearchAndSector(@Param("search") String search, @Param("sector") String sector);
}