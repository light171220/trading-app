package com.example.tradeapp.repository;

import com.example.tradeapp.entity.Transaction;
import com.example.tradeapp.entity.User;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface TransactionRepository extends JpaRepository<Transaction, Long> {
    List<Transaction> findByUserOrderByTransactionDateDesc(User user);
    
    Page<Transaction> findByUserOrderByTransactionDateDesc(User user, Pageable pageable);
    
    @Query("SELECT t FROM Transaction t JOIN FETCH t.stock WHERE t.user = :user ORDER BY t.transactionDate DESC")
    List<Transaction> findByUserWithStockOrderByTransactionDateDesc(@Param("user") User user);
}