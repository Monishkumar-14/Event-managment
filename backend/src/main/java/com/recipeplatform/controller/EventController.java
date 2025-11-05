package com.recipeplatform.controller;

import com.recipeplatform.model.Event;
import com.recipeplatform.model.User;
import com.recipeplatform.service.EventService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;
import jakarta.validation.Valid;
import java.util.List;
import java.util.Optional;
import org.springframework.http.HttpStatus; // <-- IMPORT
import com.recipeplatform.dto.EventDto; // <-- ADD THIS
@RestController
@RequestMapping("/api/events")
@CrossOrigin(origins = "http://localhost:3000")
public class EventController {

    @Autowired
    private EventService eventService;

    @GetMapping("/feed")
    public ResponseEntity<List<EventDto>> getMyFeed(@AuthenticationPrincipal User user) {
        return ResponseEntity.ok(eventService.getFeedForUser(user));
    }
    
    @GetMapping
    public ResponseEntity<List<EventDto>> getAllEvents() {
        return ResponseEntity.ok(eventService.getAllEvents());
    }

    @GetMapping("/{id}")
    public ResponseEntity<Event> getEventById(@PathVariable Long id) {
        Optional<Event> event = eventService.getEventById(id);
        return event.map(ResponseEntity::ok).orElse(ResponseEntity.notFound().build());
    }

    @GetMapping("/category/{category}")
    public ResponseEntity<List<Event>> getEventsByCategory(@PathVariable Event.Category category) {
        return ResponseEntity.ok(eventService.getEventsByCategory(category));
    }

    @GetMapping("/search")
    public ResponseEntity<List<Event>> searchEvents(@RequestParam String keyword) {
        return ResponseEntity.ok(eventService.searchEvents(keyword));
    }

    @PostMapping
    public ResponseEntity<Event> createEvent(@Valid @RequestBody Event event, @AuthenticationPrincipal User user) {
        event.setUser(user);
        Event createdEvent = eventService.createEvent(event);
        return ResponseEntity.status(HttpStatus.CREATED).body(createdEvent);
    }

    @PutMapping("/{id}")
    public ResponseEntity<Event> updateEvent(@PathVariable Long id,
                                             @Valid @RequestBody Event eventDetails,
                                             @AuthenticationPrincipal User user) {

        Event eventToUpdate = eventService.getEventById(id)
                .orElseThrow(() -> new RuntimeException("Event not found"));

        // Security Check: Allow if user is author OR user is ADMIN
        if (!eventToUpdate.getUser().getId().equals(user.getId()) &&
            !user.getRole().equals(User.Role.ADMIN)) {
            return ResponseEntity.status(HttpStatus.FORBIDDEN).build();
        }

        // Update fields
        eventToUpdate.setTitle(eventDetails.getTitle());
        eventToUpdate.setDescription(eventDetails.getDescription());
        eventToUpdate.setCategory(eventDetails.getCategory());
        eventToUpdate.setImageUrl(eventDetails.getImageUrl());
        eventToUpdate.setVideoUrl(eventDetails.getVideoUrl());

        Event updatedEvent = eventService.updateEvent(eventToUpdate);
        return ResponseEntity.ok(updatedEvent);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteEvent(@PathVariable Long id,
                                             @AuthenticationPrincipal User user) {

        Event eventToDelete = eventService.getEventById(id)
                .orElseThrow(() -> new RuntimeException("Event not found"));

        // Security Check: Allow if user is author OR user is ADMIN
        if (!eventToDelete.getUser().getId().equals(user.getId()) &&
            !user.getRole().equals(User.Role.ADMIN)) {
            return ResponseEntity.status(HttpStatus.FORBIDDEN).build();
        }

        eventService.deleteEvent(id);
        return ResponseEntity.noContent().build();
    }

    @GetMapping("/top-rated")
    public ResponseEntity<List<Event>> getTopRatedEvents() {
        return ResponseEntity.ok(eventService.getTopRatedEvents());
    }
}
