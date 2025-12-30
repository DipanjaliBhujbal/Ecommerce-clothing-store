package com.eiadss.store.rest;

import com.eiadss.store.dao.AddressRepo;
import com.eiadss.store.dao.UserRepo;
import com.eiadss.store.entity.Address;
import com.eiadss.store.entity.User;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/addresses")
@CrossOrigin(origins = {"http://localhost:5173/", "https://ecommerce-clothing-store-alpha.vercel.app"})
public class AddressController {

    @Autowired
    private AddressRepo addressRepo;

    @Autowired
    private UserRepo userRepo;

    @GetMapping("")
    public ResponseEntity<?> getUserAddresses(Authentication authentication) {
        try {
            User user = userRepo.findByUserName(authentication.getName())
                    .orElseThrow(() -> new RuntimeException("User not found"));
            
            List<Address> addresses = addressRepo.findByUser(user);
            
            Map<String, Object> response = new HashMap<>();
            response.put("addresses", addresses);
            response.put("count", addresses.size());
            
            return ResponseEntity.ok(response);
        } catch (Exception e) {
            Map<String, String> error = new HashMap<>();
            error.put("error", "Failed to fetch addresses: " + e.getMessage());
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(error);
        }
    }

    @PostMapping("")
    public ResponseEntity<?> addAddress(@Valid @RequestBody Address address, Authentication authentication) {
        try {
            User user = userRepo.findByUserName(authentication.getName())
                    .orElseThrow(() -> new RuntimeException("User not found"));
            
            address.setUser(user);
            
            if (address.isDefault()) {
                Address existingDefault = addressRepo.findByUserAndIsDefault(user, true).orElse(null);
                if (existingDefault != null) {
                    existingDefault.setDefault(false);
                    addressRepo.save(existingDefault);
                }
            }
            
            Address savedAddress = addressRepo.save(address);
            
            Map<String, Object> response = new HashMap<>();
            response.put("message", "Address added successfully");
            response.put("address", savedAddress);
            
            return ResponseEntity.status(HttpStatus.CREATED).body(response);
        } catch (Exception e) {
            Map<String, String> error = new HashMap<>();
            error.put("error", "Failed to add address: " + e.getMessage());
            return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(error);
        }
    }

    @PutMapping("/{id}")
    public ResponseEntity<?> updateAddress(@PathVariable Long id, @Valid @RequestBody Address addressDetails, Authentication authentication) {
        try {
            User user = userRepo.findByUserName(authentication.getName())
                    .orElseThrow(() -> new RuntimeException("User not found"));
            
            Address address = addressRepo.findByIdAndUserId(id, user.getId())
                    .orElseThrow(() -> new RuntimeException("Address not found or you don't have permission to update it"));
            
            address.setStreetAddress(addressDetails.getStreetAddress());
            address.setCity(addressDetails.getCity());
            address.setState(addressDetails.getState());
            address.setPostalCode(addressDetails.getPostalCode());
            address.setCountry(addressDetails.getCountry());
            
            if (addressDetails.isDefault() && !address.isDefault()) {
                Address existingDefault = addressRepo.findByUserAndIsDefault(user, true).orElse(null);
                if (existingDefault != null) {
                    existingDefault.setDefault(false);
                    addressRepo.save(existingDefault);
                }
            }
            address.setDefault(addressDetails.isDefault());
            
            Address updatedAddress = addressRepo.save(address);
            
            Map<String, Object> response = new HashMap<>();
            response.put("message", "Address updated successfully");
            response.put("address", updatedAddress);
            
            return ResponseEntity.ok(response);
        } catch (Exception e) {
            Map<String, String> error = new HashMap<>();
            error.put("error", "Failed to update address: " + e.getMessage());
            return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(error);
        }
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<?> deleteAddress(@PathVariable Long id, Authentication authentication) {
        try {
            User user = userRepo.findByUserName(authentication.getName())
                    .orElseThrow(() -> new RuntimeException("User not found"));
            
            Address address = addressRepo.findByIdAndUserId(id, user.getId())
                    .orElseThrow(() -> new RuntimeException("Address not found or you don't have permission to delete it"));
            
            addressRepo.delete(address);
            
            Map<String, String> response = new HashMap<>();
            response.put("message", "Address deleted successfully");
            
            return ResponseEntity.ok(response);
        } catch (Exception e) {
            Map<String, String> error = new HashMap<>();
            error.put("error", "Failed to delete address: " + e.getMessage());
            return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(error);
        }
    }

    @PutMapping("/{id}/default")
    public ResponseEntity<?> setDefaultAddress(@PathVariable Long id, Authentication authentication) {
        try {
            User user = userRepo.findByUserName(authentication.getName())
                    .orElseThrow(() -> new RuntimeException("User not found"));
            
            Address newDefaultAddress = addressRepo.findByIdAndUserId(id, user.getId())
                    .orElseThrow(() -> new RuntimeException("Address not found or you don't have permission to update it"));
            
            Address existingDefault = addressRepo.findByUserAndIsDefault(user, true).orElse(null);
            if (existingDefault != null) {
                existingDefault.setDefault(false);
                addressRepo.save(existingDefault);
            }
            
            newDefaultAddress.setDefault(true);
            addressRepo.save(newDefaultAddress);
            
            Map<String, Object> response = new HashMap<>();
            response.put("message", "Default address updated successfully");
            response.put("address", newDefaultAddress);
            
            return ResponseEntity.ok(response);
        } catch (Exception e) {
            Map<String, String> error = new HashMap<>();
            error.put("error", "Failed to set default address: " + e.getMessage());
            return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(error);
        }
    }
}
