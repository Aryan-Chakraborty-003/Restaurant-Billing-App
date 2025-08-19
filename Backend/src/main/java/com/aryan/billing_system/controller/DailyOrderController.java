package com.aryan.billing_system.controller;

import com.aryan.billing_system.dto.BillRequest;
import com.aryan.billing_system.model.DailyOrder;
import com.aryan.billing_system.model.Item;
import com.aryan.billing_system.repository.DailyOrderRepository;
import com.aryan.billing_system.repository.ItemRepository;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDate;
import java.util.UUID;

@RestController
@RequestMapping("/api/orders")
@CrossOrigin(origins = "http://localhost:3000")
public class DailyOrderController {

    @Autowired
    private ItemRepository itemRepository;

    @Autowired
    private DailyOrderRepository dailyOrderRepository;

    // Create bill and return result
    @PostMapping
    public DailyOrder createBill(@RequestBody BillRequest request) {
        double subtotal = 0.0;

        // Calculate subtotal
        for (BillRequest.OrderedItem orderedItem : request.getItems()) {
            Item item = itemRepository.findByNameStartingWithIgnoreCase(orderedItem.getItemName())
                                      .stream()
                                      .filter(i -> i.getName().equalsIgnoreCase(orderedItem.getItemName()))
                                      .findFirst()
                                      .orElseThrow(() -> new RuntimeException("Item not found: " + orderedItem.getItemName()));

            subtotal += item.getPrice() * orderedItem.getQuantity();
        }

        // Apply discount
        double discountAmount = (request.getDiscountPercentage() / 100.0) * subtotal;
        double discountedTotal = subtotal - discountAmount;

        // Add GST (e.g. 18%)
        double gstAmount = 0.18 * discountedTotal;
        double finalTotal = discountedTotal + gstAmount;

        // Create bill number
        String billNumber = UUID.randomUUID().toString().substring(0, 8).toUpperCase();

        // Save to DB
        DailyOrder order = new DailyOrder(
            request.getCustomerName(),
            finalTotal,
            billNumber,
            LocalDate.now()
        );

        dailyOrderRepository.save(order);

        return order;
    }
}
