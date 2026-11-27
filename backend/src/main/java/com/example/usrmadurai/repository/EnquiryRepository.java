package com.example.usrmadurai.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import com.example.usrmadurai.model.Enquiry;

public interface EnquiryRepository extends JpaRepository<Enquiry, Long> {}
