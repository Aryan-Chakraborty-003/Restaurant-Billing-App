package com.aryan.billing_system.model;

import jakarta.persistence.*;
import java.time.LocalDate;

@Entity
@Table(name = "daily_order")
public class DailyOrder {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String customerName;
    private double totalAmount;
    private String billNumber;
    private LocalDate date;

    public DailyOrder() {}

    public DailyOrder(String customerName, double totalAmount, String billNumber, LocalDate date) {
        this.customerName = customerName;
        this.totalAmount = totalAmount;
        this.billNumber = billNumber;
        this.date = date;
    }
    
    public String getCustomerName() {
        return customerName;
    }

    public void setCustomerName(String customerName) {
        this.customerName = customerName;
    }

    public double getTotalAmount() {
        return totalAmount;
    }

    public void setTotalAmount(double totalAmount) {
        this.totalAmount = totalAmount;
    }

    public String getBillNumber() {
        return billNumber;
    }

    public void setBillNumber(String billNumber) {
        this.billNumber = billNumber;
    }

    public LocalDate getDate() {
        return date;
    }

    public void setDate(LocalDate date) {
        this.date = date;
    }
}
