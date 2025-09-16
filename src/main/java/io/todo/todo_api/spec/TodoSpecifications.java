package io.todo.todo_api.spec;

import io.todo.todo_api.domain.Priority;
import io.todo.todo_api.domain.Status;
import io.todo.todo_api.domain.Todo;
import org.springframework.data.jpa.domain.Specification;

import java.time.LocalDateTime;
import java.util.Set;

public final class TodoSpecifications {

    private TodoSpecifications() {}

    public static Specification<Todo> titleContains(String keyword) {
        return (root, query, cb) -> keyword == null || keyword.isBlank()
                ? cb.conjunction()
                : cb.like(cb.lower(root.get("title")), "%" + keyword.toLowerCase() + "%");
    }

    public static Specification<Todo> contentContains(String keyword) {
        return (root, query, cb) -> keyword == null || keyword.isBlank()
                ? cb.conjunction()
                : cb.like(cb.lower(root.get("content")), "%" + keyword.toLowerCase() + "%");
    }

    public static Specification<Todo> dueDateBetween(LocalDateTime from, LocalDateTime to) {
        return (root, query, cb) -> {
            if (from == null && to == null) return cb.conjunction();
            if (from != null && to != null) return cb.between(root.get("dueDate"), from, to);
            if (from != null) return cb.greaterThanOrEqualTo(root.get("dueDate"), from);
            return cb.lessThanOrEqualTo(root.get("dueDate"), to);
        };
    }

    public static Specification<Todo> createdAtBetween(LocalDateTime from, LocalDateTime to) {
        return (root, query, cb) -> {
            if (from == null && to == null) return cb.conjunction();
            if (from != null && to != null) return cb.between(root.get("createdAt"), from, to);
            if (from != null) return cb.greaterThanOrEqualTo(root.get("createdAt"), from);
            return cb.lessThanOrEqualTo(root.get("createdAt"), to);
        };
    }

    public static Specification<Todo> withPriority(Priority priority) {
        return (root, query, cb) -> priority == null ? cb.conjunction() : cb.equal(root.get("priority"), priority);
    }

    public static Specification<Todo> withStatus(Status status) {
        return (root, query, cb) -> status == null ? cb.conjunction() : cb.equal(root.get("status"), status);
    }

    public static Specification<Todo> hasAnyTag(Set<String> tags) {
        return (root, query, cb) -> {
            if (tags == null || tags.isEmpty()) return cb.conjunction();
            var join = root.joinSet("tags");
            query.distinct(true);
            return join.in(tags);
        };
    }
}


