package com.aryan.billing_system.controller;

import com.aryan.billing_system.model.Item;
import com.aryan.billing_system.repository.ItemRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/items")
@CrossOrigin(origins = "http://localhost:3000") 
public class ItemController {

    @Autowired
    private ItemRepository itemRepository;

    //  Get all items
    @GetMapping
    public List<Item> getAllItems() {
        return itemRepository.findAll();
    }

    //  Add a new item
    @PostMapping
    public Item addItem(@RequestBody Item item) {
        return itemRepository.save(item);
    }

    //  Update item price
    @PutMapping("/{id}")
    public Item updateItem(@PathVariable Long id, @RequestBody Item updatedItem) {
        Item item = itemRepository.findById(id).orElseThrow(() -> new RuntimeException("Item not found"));
        item.setName(updatedItem.getName());
        item.setPrice(updatedItem.getPrice());
        return itemRepository.save(item);
    }

    //  Delete item
    @DeleteMapping("/{id}")
    public String deleteItem(@PathVariable Long id) {
        itemRepository.deleteById(id);
        return "Item deleted successfully";
    }

    //  Search suggestions (like typing “chi” for Chicken Curry)
    @GetMapping("/search")
    public List<Item> searchItems(@RequestParam("q") String prefix) {
        return itemRepository.findByNameStartingWithIgnoreCase(prefix);
    }
}
