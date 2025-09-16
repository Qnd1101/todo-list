package io.todo.todo_api.web;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.time.Duration;
import java.util.List;

@RestController
@RequestMapping("/api/todos/alarms")
public class AlarmController {

    @GetMapping
    public ResponseEntity<List<String>> list() {
        // 스켈레톤: 알람 규칙/스케줄 목록 반환 자리
        return ResponseEntity.ok(List.of(
                "dueDate-1h-before",
                "dueDate-24h-before"
        ));
    }
}



