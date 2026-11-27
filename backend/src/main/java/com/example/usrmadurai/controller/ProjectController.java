package com.example.usrmadurai.controller;

import java.util.List;
import org.springframework.web.bind.annotation.*;
import com.example.usrmadurai.model.Project;
import com.example.usrmadurai.repository.ProjectRepository;

@RestController
@RequestMapping("/api/projects")
@CrossOrigin(origins = "http://localhost:5173")
public class ProjectController {
    private final ProjectRepository projects;
    public ProjectController(ProjectRepository projects) { this.projects = projects; }

    @GetMapping
    public List<Project> getPublicProjects() {
        return projects.findAll();
    }
}
