package com.xjd.course.mvccourse.controller;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.Map;

@RestController
public class FirstController {

    @GetMapping("/hello-world")
    public Map<String, Object> helloWorld() {
        return null;
//        return Map.of("message", "hello world !");
    }
}
