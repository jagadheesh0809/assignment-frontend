package com.example.demo.controller;

import com.example.demo.model.User;
import com.example.demo.repository.UserRepository;
import com.example.demo.util.JwtUtil;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.Map;
import java.util.Optional;

@RestController
@RequestMapping("/api/auth")
public class AuthController {

    private final UserRepository userRepository;
    private final JwtUtil jwtUtil;

    public AuthController(UserRepository userRepository, JwtUtil jwtUtil) {
        this.userRepository = userRepository;
        this.jwtUtil = jwtUtil;
    }

    @PostMapping("/student-register")
    public ResponseEntity<?> studentRegister(@RequestBody Map<String, String> body) {
        String studentId = body.get("studentId");
        if (userRepository.findByCustomIdAndRole(studentId, "student").isPresent()) {
            return ResponseEntity.status(409).body(Map.of("message", "Student already exists"));
        }
        User s = new User();
        s.setCustomId(studentId);
        s.setName(body.get("name"));
        s.setPassword(body.get("password"));
        s.setRole("student");
        userRepository.save(s);
        return ResponseEntity.ok(Map.of("message", "Student registered"));
    }

    @PostMapping("/student-login")
    public ResponseEntity<?> studentLogin(@RequestBody Map<String, String> body) {
        Optional<User> userOpt = userRepository.findByCustomIdAndRole(body.get("studentId"), "student");
        if (userOpt.isEmpty() || !userOpt.get().getPassword().equals(body.get("password"))) {
            return ResponseEntity.status(400).body(Map.of("message", "Invalid credentials"));
        }
        User user = userOpt.get();
        String token = jwtUtil.generateToken(user.getId(), "student");

        Map<String, Object> resp = new HashMap<>();
        resp.put("message", "Login successful");
        resp.put("token", token);
        resp.put("role", "student");
        resp.put("student", user);
        return ResponseEntity.ok(resp);
    }

    @PostMapping("/teacher-register")
    public ResponseEntity<?> teacherRegister(@RequestBody Map<String, String> body) {
        String teacherId = body.get("teacherId");
        if (userRepository.findByCustomIdAndRole(teacherId, "teacher").isPresent()) {
            return ResponseEntity.status(409).body(Map.of("message", "Teacher already exists"));
        }
        User t = new User();
        t.setCustomId(teacherId);
        t.setName(body.get("name"));
        t.setSubject(body.get("subject"));
        t.setPassword(body.get("password"));
        t.setRole("teacher");
        userRepository.save(t);
        return ResponseEntity.ok(Map.of("message", "Teacher registered"));
    }

    @PostMapping("/teacher-login")
    public ResponseEntity<?> teacherLogin(@RequestBody Map<String, String> body) {
        Optional<User> userOpt = userRepository.findByCustomIdAndRole(body.get("teacherId"), "teacher");
        if (userOpt.isEmpty() || !userOpt.get().getPassword().equals(body.get("password"))) {
            return ResponseEntity.status(400).body(Map.of("message", "Invalid credentials"));
        }
        User user = userOpt.get();
        String token = jwtUtil.generateToken(user.getId(), "teacher");

        Map<String, Object> resp = new HashMap<>();
        resp.put("message", "Login successful");
        resp.put("token", token);
        resp.put("role", "teacher");
        resp.put("teacher", user);
        return ResponseEntity.ok(resp);
    }
}
