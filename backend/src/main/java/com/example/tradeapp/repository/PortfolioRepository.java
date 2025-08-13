package com.example.tradeapp.repository;

import com.example.tradeapp.entity.Portfolio;
import com.example.tradeapp.entity.User;
import com.example.tradeapp.entity.Stock;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface PortfolioRepository extends JpaRepository<Portfolio, Long> {
    List<Portfolio> findByUser(User user);
    
    Optional<Portfolio> findByUserAndStock(User user, Stock stock);
    
    @Query("SELECT p FROM Portfolio p JOIN FETCH p.stock WHERE p.user = :user")
    List<Portfolio> findByUserWithStock(@Param("user") User user);
    
    @Query("SELECT SUM(p.totalInvested) FROM Portfolio p WHERE p.user = :user")
    Double getTotalInvestedByUser(@Param("user") User user);
}