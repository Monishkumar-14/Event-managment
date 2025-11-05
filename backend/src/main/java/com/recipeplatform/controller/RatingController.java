package com.recipeplatform.controller;

import com.recipeplatform.model.Rating;
import com.recipeplatform.model.RatingRequest;
import com.recipeplatform.model.User;
import com.recipeplatform.service.RatingService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/api/events/{eventId}/ratings")
@CrossOrigin(origins = "http://localhost:3000") // <-- IMPORTANT
public class RatingController {

    @Autowired
    private RatingService ratingService;

    // Endpoint for submitting a new rating
    // POST /api/events/{eventId}/ratings
    @PostMapping
    public ResponseEntity<Rating> submitRating(@PathVariable Long eventId,
                                               @AuthenticationPrincipal User user,
                                               @RequestBody RatingRequest ratingRequest) {
        Rating savedRating = ratingService.submitRating(eventId, user, ratingRequest);
        return ResponseEntity.ok(savedRating);
    }

    // Endpoint for getting the average rating
    // GET /api/events/{eventId}/ratings/average
    @GetMapping("/average")
    public ResponseEntity<Map<String, Double>> getAverageRating(@PathVariable Long eventId) {
        return ResponseEntity.ok(ratingService.getAverageRating(eventId));
    }
}