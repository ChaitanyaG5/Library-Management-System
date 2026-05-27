package org.example.springbootdemoproject1.controller;

import jakarta.persistence.GeneratedValue;
import org.springframework.stereotype.Repository;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@CrossOrigin(origins = "http://localhost:5173")
public class HomeController {
    @GetMapping("/")
    public String home() {
        return "<h1>Welcome to SpringBoot.</h1>" ;
    }
}
