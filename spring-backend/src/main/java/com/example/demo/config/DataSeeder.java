package com.example.demo.config;

import com.example.demo.model.User;
import com.example.demo.repository.UserRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

@Configuration
public class DataSeeder {

    @Bean
    CommandLineRunner seedUsers(UserRepository userRepository) {
        return args -> {
            if (userRepository.findByCustomIdAndRole("2400031448", "student").isEmpty()) {
                User student = new User();
                student.setCustomId("2400031448");
                student.setName("Test User");
                student.setPassword("123456");
                student.setRole("student");
                userRepository.save(student);
            }

            if (userRepository.findByCustomIdAndRole("t2024", "teacher").isEmpty()) {
                User teacher = new User();
                teacher.setCustomId("t2024");
                teacher.setName("Test Teacher");
                teacher.setPassword("teach123");
                teacher.setRole("teacher");
                teacher.setSubject("Mathematics");
                userRepository.save(teacher);
            }
        };
    }
}
