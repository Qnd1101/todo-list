package io.todo.todo_api.service;

import io.todo.todo_api.domain.Todo;
import io.todo.todo_api.repository.TodoRepository;
import io.todo.todo_api.spec.TodoSpecifications;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.domain.Specification;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.Optional;
import java.util.Set;
import java.util.List;

@Service
@Transactional(readOnly = true)
public class TodoService {

    private final TodoRepository todoRepository;

    public TodoService(TodoRepository todoRepository) {
        this.todoRepository = todoRepository;
    }

    @Transactional
    public Todo create(Todo todo) {
        return todoRepository.save(todo);
    }

    @Transactional
    public Optional<Todo> update(Long id, Todo changed) {
        return todoRepository.findById(id).map(existing -> {
            existing.setTitle(changed.getTitle());
            existing.setContent(changed.getContent());
            existing.setDueDate(changed.getDueDate());
            existing.setPriority(changed.getPriority());
            existing.setStatus(changed.getStatus());
            existing.setTags(changed.getTags());
            return existing;
        });
    }

    @Transactional
    public void delete(Long id) {
        todoRepository.deleteById(id);
    }

    public Optional<Todo> get(Long id) {
        return todoRepository.findById(id);
    }

    public Page<Todo> search(
            String titleKeyword,
            String contentKeyword,
            LocalDateTime dueFrom,
            LocalDateTime dueTo,
            LocalDateTime createdFrom,
            LocalDateTime createdTo,
            io.todo.todo_api.domain.Priority priority,
            io.todo.todo_api.domain.Status status,
            Set<String> tags,
            Pageable pageable
    ) {
        Specification<Todo> spec = Specification
                .where(TodoSpecifications.titleContains(titleKeyword))
                .and(TodoSpecifications.contentContains(contentKeyword))
                .and(TodoSpecifications.dueDateBetween(dueFrom, dueTo))
                .and(TodoSpecifications.createdAtBetween(createdFrom, createdTo))
                .and(TodoSpecifications.withPriority(priority))
                .and(TodoSpecifications.withStatus(status))
                .and(TodoSpecifications.hasAnyTag(tags));

        return todoRepository.findAll(spec, pageable);
    }

    public List<String> findTags(String query) {
        return todoRepository.findDistinctTags(query);
    }
}


