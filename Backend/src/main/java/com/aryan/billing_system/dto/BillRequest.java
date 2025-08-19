package com.aryan.billing_system.dto;

import java.util.List;

public class BillRequest {

    private String customerName;
    private List<OrderedItem> items;
    private double discountPercentage;

    // Nested class for each item ordered
    public static class OrderedItem {
        private String itemName;
        private int quantity;

        public String getItemName() {
            return itemName;
        }

        public int getQuantity() {
            return quantity;
        }
    }

    public String getCustomerName() {
        return customerName;
    }

    public List<OrderedItem> getItems() {
        return items;
    }

    public double getDiscountPercentage() {
        return discountPercentage;
    }
}
