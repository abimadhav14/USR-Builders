package com.example.usrmadurai.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import com.example.usrmadurai.model.Project;

public interface ProjectRepository extends JpaRepository<Project, Long> {}
