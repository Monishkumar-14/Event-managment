package com.recipeplatform.model;

import jakarta.persistence.*;
import jakarta.validation.constraints.Max;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotNull;
import java.time.LocalDateTime;


import com.fasterxml.jackson.annotation.JsonIgnore;
import com.fasterxml.jackson.annotation.JsonProperty;
import java.util.HashMap; // <-- IMPORT
import java.util.Map;
@Entity
@Table(name = "ratings")
public class Rating {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @NotNull
    @Min(1)
    @Max(5)
    private Integer score;

    private LocalDateTime createdAt;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "user_id", nullable = false)
    @JsonIgnore
    private User user;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "event_id", nullable = false)
    @JsonIgnore
    private Event event;

    // Constructors
    public Rating() {
        this.createdAt = LocalDateTime.now();
    }


    // Getters and Setters
    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public Integer getScore() { return score; }
    public void setScore(Integer score) { this.score = score; }

    public LocalDateTime getCreatedAt() { return createdAt; }
    public void setCreatedAt(LocalDateTime createdAt) { this.createdAt = createdAt; }

    public User getUser() { return user; }
    public void setUser(User user) { this.user = user; }

    public Event getEvent() { return event; }
    public void setEvent(Event event) { this.event = event; }
    @JsonProperty("event")
    public Map<String, Object> getSimpleEvent() {
        if (this.event != null) {
            Map<String, Object> simpleEvent = new HashMap<>();
            simpleEvent.put("id", this.event.getId());
            simpleEvent.put("title", this.event.getTitle());
            return simpleEvent;
        }
        return null;
    }
    @JsonProperty("user")
    public Map<String, Object> getSimpleUser() {
        if (this.user != null) {
            Map<String, Object> simpleUser = new HashMap<>();
            simpleUser.put("id", this.user.getId());
            simpleUser.put("username", this.user.getUsername());
            return simpleUser;
        }
        return null;
    }
}
