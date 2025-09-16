package io.todo.todo_api;

import io.todo.todo_api.domain.Priority;
import io.todo.todo_api.domain.Status;
import io.todo.todo_api.domain.Todo;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.http.MediaType;
import org.springframework.test.web.servlet.MockMvc;

import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.*;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

@SpringBootTest
@AutoConfigureMockMvc
class TodoIntegrationTests {

    @Autowired
    MockMvc mvc;

    @Test
    void crud_endpoints_work() throws Exception {
        String payload = "{\"title\":\"task A\",\"content\":\"c\",\"priority\":\"HIGH\",\"status\":\"TODO\"}";

        var createRes = mvc.perform(post("/api/todos")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(payload))
                .andExpect(status().isCreated())
                .andReturn();

        String location = createRes.getResponse().getHeader("Location");

        mvc.perform(get(location))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.title").value("task A"));

        String update = "{\"title\":\"task B\",\"content\":\"d\",\"priority\":\"MEDIUM\",\"status\":\"IN_PROGRESS\"}";
        mvc.perform(put(location)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(update))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.title").value("task B"));

        mvc.perform(delete(location))
                .andExpect(status().isNoContent());
    }
}



