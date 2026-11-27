package com.example.usrmadurai.repository;

import java.util.Optional;
import org.springframework.data.jpa.repository.JpaRepository;
import com.example.usrmadurai.model.AdminUser;

public interface AdminUserRepository extends JpaRepository<AdminUser, Long> {
    Optional<AdminUser> findByUsername(String username);
}
