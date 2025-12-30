package com.eiadss.store.dao;

import com.eiadss.store.entity.Address;
import com.eiadss.store.entity.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.repository.query.Param;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface AddressRepo extends JpaRepository<Address, Long> {
    List<Address> findByUser(User user);
    List<Address> findByUserId(Long userId);
    Optional<Address> findByUserAndIsDefault(User user, boolean isDefault);
    Optional<Address> findByIdAndUserId(Long addressId, Long userId);
}
