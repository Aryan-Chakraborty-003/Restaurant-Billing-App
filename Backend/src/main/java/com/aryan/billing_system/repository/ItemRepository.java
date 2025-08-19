package com.aryan.billing_system.repository;

import com.aryan.billing_system.model.Item;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface ItemRepository extends JpaRepository<Item, Long> {
    List<Item> findByNameStartingWithIgnoreCase(String prefix); // for search suggestions
}
