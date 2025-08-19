package com.aryan.billing_system.repository;

import com.aryan.billing_system.model.DailyOrder;
import org.springframework.data.jpa.repository.JpaRepository;

public interface DailyOrderRepository extends JpaRepository<DailyOrder, Long> {
}
