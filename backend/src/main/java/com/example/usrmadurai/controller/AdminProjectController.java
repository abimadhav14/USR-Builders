
package com.example.usrmadurai.controller;

import java.util.Map;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import com.example.usrmadurai.model.Project;
import com.example.usrmadurai.repository.ProjectRepository;

@RestController
@RequestMapping("/api/admin/projects")
@CrossOrigin(
    origins = {
        "http://localhost:5173",
        "https://frontend-gkx7tmyjf-abimadhav14.vercel.app",
        "https://frontend-silk-iota-94.vercel.app",
        "https://frontend-4romromit-abimadhav14.vercel.app"
    },
    allowedHeaders = {"Authorization", "Content-Type"},
    methods = {
        RequestMethod.GET,
        RequestMethod.POST,
        RequestMethod.PUT,
        RequestMethod.DELETE,
        RequestMethod.OPTIONS
    }
)
public class AdminProjectController {

    private final ProjectRepository projects;

    public AdminProjectController(ProjectRepository projects) {
        this.projects = projects;
    }

    @GetMapping
    public ResponseEntity<?> getAllProjects() {
        return ResponseEntity.ok(projects.findAll());
    }

    @PostMapping
    public ResponseEntity<?> createProject(@RequestBody Project project) {

        String error = validate(project);

        if (error != null) {
            return ResponseEntity.badRequest()
                    .body(Map.of("message", error));
        }

        project.setId(null);

        return ResponseEntity.status(HttpStatus.CREATED)
                .body(projects.save(project));
    }

    @PutMapping("/{id}")
    public ResponseEntity<?> updateProject(
            @PathVariable Long id,
            @RequestBody Project project) {

        if (!projects.existsById(id)) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND)
                    .body(Map.of("message", "Project not found."));
        }

        String error = validate(project);

        if (error != null) {
            return ResponseEntity.badRequest()
                    .body(Map.of("message", error));
        }

        project.setId(id);

        return ResponseEntity.ok(projects.save(project));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<?> deleteProject(@PathVariable Long id) {

        if (!projects.existsById(id)) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND)
                    .body(Map.of("message", "Project not found."));
        }

        projects.deleteById(id);

        return ResponseEntity.ok(
                Map.of("message", "Project deleted successfully.")
        );
    }

    private String validate(Project p) {

        if (p == null ||
                blank(p.getTitle()) ||
                blank(p.getLocation()) ||
                blank(p.getType()) ||
                blank(p.getStatus()) ||
                blank(p.getDescription())) {

            return "Please fill in all required project fields.";
        }

        if (!p.getStatus().equals("Ongoing") &&
                !p.getStatus().equals("Completed")) {

            return "Status must be Ongoing or Completed.";
        }

        return null;
    }

    private boolean blank(String value) {
        return value == null || value.trim().isEmpty();
    }
}
