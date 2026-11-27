package com.example.usrmadurai.service;

import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.crypto.password.PasswordEncoder;
import com.example.usrmadurai.model.AdminUser;
import com.example.usrmadurai.model.Project;
import com.example.usrmadurai.repository.AdminUserRepository;
import com.example.usrmadurai.repository.ProjectRepository;

@Configuration
public class DatabaseInitializer {
    @Bean
    CommandLineRunner initializeDatabase(
            AdminUserRepository admins,
            ProjectRepository projects,
            PasswordEncoder encoder) {
        return args -> {
            if (admins.findByUsername("admin").isEmpty()) {
                admins.save(new AdminUser("admin", encoder.encode("Elevanta@123"), "ADMIN"));
            }

            if (projects.count() == 0) {
                projects.save(new Project(
                    "Modern Luxury Villa", "Chennai, Tamil Nadu", "Residential", "Completed",
                    "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1000",
                    "A modern luxury villa with elegant architecture and spacious interiors."
                ));
                projects.save(new Project(
                    "Contemporary Family Home", "Madurai, Tamil Nadu", "Residential", "Ongoing",
                    "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1000",
                    "A thoughtfully planned family home with comfortable living spaces."
                ));
                projects.save(new Project(
                    "Commercial Office Building", "Coimbatore, Tamil Nadu", "Commercial", "Completed",
                    "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1000",
                    "A contemporary commercial building with practical office spaces."
                ));
            }
        };
    }
}
