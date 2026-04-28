package com.example.demo.controller;

import com.example.demo.model.Assignment;
import com.example.demo.model.Submission;
import com.example.demo.model.User;
import com.example.demo.repository.AssignmentRepository;
import com.example.demo.repository.SubmissionRepository;
import com.example.demo.repository.UserRepository;
import jakarta.servlet.http.HttpServletRequest;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.io.File;
import java.io.IOException;
import java.text.SimpleDateFormat;
import java.util.Date;
import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

@RestController
@RequestMapping("/api/assignments")
public class AssignmentController {

    private final AssignmentRepository assignmentRepo;
    private final SubmissionRepository submissionRepo;
    private final UserRepository userRepo;
    private final String uploadDir;

    public AssignmentController(
            AssignmentRepository assignmentRepo,
            SubmissionRepository submissionRepo,
            UserRepository userRepo,
            @Value("${app.upload.dir:uploads}") String uploadDir
    ) {
        this.assignmentRepo = assignmentRepo;
        this.submissionRepo = submissionRepo;
        this.userRepo = userRepo;
        this.uploadDir = uploadDir;
    }

    @GetMapping
    public ResponseEntity<?> getAllAssignments() {
        return ResponseEntity.ok(assignmentRepo.findAll());
    }

    @GetMapping("/{id}")
    public ResponseEntity<?> getAssignment(@PathVariable Long id) {
        return assignmentRepo.findById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @PostMapping
    public ResponseEntity<?> createAssignment(HttpServletRequest request, @RequestBody Map<String, String> body) {
        String role = (String) request.getAttribute("userRole");
        if (!"teacher".equals(role)) return ResponseEntity.status(403).build();

        Long teacherId = (Long) request.getAttribute("userId");
        User teacher = userRepo.findById(teacherId).orElseThrow();

        Assignment a = new Assignment();
        a.setTitle(body.get("title"));
        a.setDescription(body.get("description"));
        // parse date simple
        try {
            a.setDeadline(new SimpleDateFormat("yyyy-MM-dd").parse(body.get("deadline")));
        } catch (Exception e) {}
        a.setTeacherId(teacher);
        
        Assignment saved = assignmentRepo.save(a);
        return ResponseEntity.ok(saved);
    }

    @PostMapping("/{id}/submit")
    public ResponseEntity<?> submitAssignment(HttpServletRequest request,
                                              @PathVariable Long id,
                                              @RequestParam("file") MultipartFile file) {
        String role = (String) request.getAttribute("userRole");
        if (!"student".equals(role)) return ResponseEntity.status(403).build();

        Long studentId = (Long) request.getAttribute("userId");

        try {
            File dir = new File(uploadDir);
            dir.mkdirs();
            String filename = System.currentTimeMillis() + "-" + file.getOriginalFilename();
            file.transferTo(new File(dir, filename));

            Submission sub = new Submission();
            sub.setAssignmentId(id);
            sub.setStudentId(userRepo.findById(studentId).orElseThrow());
            sub.setFileUrl("/uploads/" + filename);
            submissionRepo.save(sub);

            return ResponseEntity.ok(sub);
        } catch (IOException e) {
            return ResponseEntity.status(500).build();
        }
    }

    @GetMapping("/{id}/submissions")
    public ResponseEntity<?> getSubmissions(HttpServletRequest request, @PathVariable Long id) {
        String role = (String) request.getAttribute("userRole");
        Long userId = (Long) request.getAttribute("userId");

        if ("student".equals(role)) {
            return ResponseEntity.ok(submissionRepo.findByAssignmentIdAndStudentId_Id(id, userId));
        } else {
            return ResponseEntity.ok(submissionRepo.findByAssignmentId(id));
        }
    }

    @PostMapping("/submissions/{subId}/grade")
    public ResponseEntity<?> gradeSubmission(HttpServletRequest request, 
                                             @PathVariable Long subId, 
                                             @RequestBody Map<String, String> body) {
        String role = (String) request.getAttribute("userRole");
        if (!"teacher".equals(role)) return ResponseEntity.status(403).build();

        Submission sub = submissionRepo.findById(subId).orElseThrow();
        sub.setGrade(body.get("grade"));
        sub.setFeedback(body.get("feedback"));
        submissionRepo.save(sub);

        return ResponseEntity.ok(sub);
    }
}
