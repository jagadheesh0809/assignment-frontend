package com.example.demo.model;

import com.fasterxml.jackson.annotation.JsonProperty;
import jakarta.persistence.*;
import lombok.Data;
import java.util.Date;

@Data
@Entity
public class Submission {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @JsonProperty("_id")
    private Long id;

    private Long assignmentId;

    @ManyToOne
    @JoinColumn(name = "student_id")
    private User studentId;

    private String fileUrl;
    
    private String grade;
    
    @Column(length = 1000)
    private String feedback;

    private Date submittedAt;

    @PrePersist
    protected void onCreate() {
        submittedAt = new Date();
    }
}
