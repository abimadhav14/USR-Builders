package com.example.usrmadurai.controller;

import java.util.Map;
import java.util.regex.Pattern;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import com.example.usrmadurai.model.Enquiry;
import com.example.usrmadurai.repository.EnquiryRepository;

@RestController
@RequestMapping("/api/enquiries")
@CrossOrigin(origins = "http://localhost:5173")
public class EnquiryController {
    private final EnquiryRepository enquiries;
    private static final Pattern EMAIL = Pattern.compile("^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$");

    public EnquiryController(EnquiryRepository enquiries) { this.enquiries = enquiries; }

    @GetMapping("/test")
    public String test() { return "USR Builders Enquiry API is running!"; }

    @PostMapping
    public ResponseEntity<?> createEnquiry(@RequestBody Enquiry enquiry) {
        if (enquiry == null || blank(enquiry.getName()) || blank(enquiry.getPhone()) ||
            blank(enquiry.getEmail()) || blank(enquiry.getConstructionType()) ||
            blank(enquiry.getRequirements())) {
            return ResponseEntity.badRequest().body(Map.of("message", "Please fill in all required fields."));
        }
        if (!enquiry.getPhone().matches("\\d{10}")) {
            return ResponseEntity.badRequest().body(Map.of("message", "Phone number must contain exactly 10 digits."));
        }
        if (!EMAIL.matcher(enquiry.getEmail()).matches()) {
            return ResponseEntity.badRequest().body(Map.of("message", "Enter a valid email address."));
        }
        enquiry.setId(null);
        Enquiry saved = enquiries.save(enquiry);
        return ResponseEntity.status(HttpStatus.CREATED).body(Map.of(
            "message", "Enquiry submitted successfully.",
            "enquiryId", saved.getId(),
            "enquiry", saved
        ));
    }

    @GetMapping
    public ResponseEntity<?> getAllEnquiries() {
        return ResponseEntity.ok(enquiries.findAll());
    }

    @GetMapping("/{id}")
    public ResponseEntity<?> getEnquiry(@PathVariable Long id) {
        return enquiries.findById(id)
            .<ResponseEntity<?>>map(ResponseEntity::ok)
            .orElseGet(() -> ResponseEntity.status(HttpStatus.NOT_FOUND)
                .body(Map.of("message", "Enquiry not found.")));
    }

    private boolean blank(String value) { return value == null || value.trim().isEmpty(); }
}
