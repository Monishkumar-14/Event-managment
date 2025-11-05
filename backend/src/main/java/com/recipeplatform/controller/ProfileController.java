package com.recipeplatform.controller;

import com.recipeplatform.dto.EventDto;
import com.recipeplatform.model.Comment;
import com.recipeplatform.model.Rating;
import com.recipeplatform.model.User;
import com.recipeplatform.service.CommentService;
import com.recipeplatform.service.RatingService;
import com.recipeplatform.service.EventService;
import com.recipeplatform.service.FollowService; // <-- ADDED
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;
import java.util.Map; // <-- ADDED
import java.util.HashMap; // <-- ADDED

@RestController
@RequestMapping("/api/profile")
@CrossOrigin(origins = "http://localhost:3000")
public class ProfileController {

    @Autowired
    private EventService eventService;

    @Autowired
    private CommentService commentService;

    @Autowired
    private RatingService ratingService;

    @Autowired
    private FollowService followService; // <-- ADDED

    // --- ADDED ---
    // Endpoint for Organiser/Admin stats
    @GetMapping("/stats")
    public ResponseEntity<Map<String, Object>> getMyStats(@AuthenticationPrincipal User user) {
        Long totalFollowers = followService.getFollowerCount(user);
        List<EventDto> myEvents = eventService.getMyEvents(user);
        
        Map<String, Object> stats = new HashMap<>();
        stats.put("totalFollowers", totalFollowers);
        stats.put("totalEvents", myEvents.size());
        
        return ResponseEntity.ok(stats);
    }

    // Endpoint for "My Events"
    @GetMapping("/my-events")
    public ResponseEntity<List<EventDto>> getMyEvents(@AuthenticationPrincipal User user) {
        return ResponseEntity.ok(eventService.getMyEvents(user));
    }

    // Endpoint for "My Comments"
    @GetMapping("/my-comments")
    public ResponseEntity<List<Comment>> getMyComments(@AuthenticationPrincipal User user) {
        return ResponseEntity.ok(commentService.getCommentsByUser(user));
    }

    // Endpoint for "My Ratings"
    @GetMapping("/my-ratings")
    public ResponseEntity<List<Rating>> getMyRatings(@AuthenticationPrincipal User user) {
        return ResponseEntity.ok(ratingService.getRatingsByUser(user));
    }
}