package com.example.demo.model;

import com.fasterxml.jackson.annotation.JsonProperty;
import jakarta.persistence.*;
import lombok.Data;

@Data
@Entity
@Table(name = "users")
public class User {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @JsonProperty("_id")
    private Long id;

    // Used for studentId or teacherId depending on role
    private String customId;
    
    private String name;
    private String password;
    private String role; // "student" or "teacher"
    
    private String subject; // only for teacher
}
