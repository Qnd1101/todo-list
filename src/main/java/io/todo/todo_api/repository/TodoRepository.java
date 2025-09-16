package io.todo.todo_api.repository;

import io.todo.todo_api.domain.Todo;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.JpaSpecificationExecutor;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.util.List;

public interface TodoRepository extends JpaRepository<Todo, Long>, JpaSpecificationExecutor<Todo> {

    @Query("select distinct t from Todo td join td.tags t where (:q is null or t like concat('%', :q, '%'))")
    List<String> findDistinctTags(@Param("q") String query);
}


