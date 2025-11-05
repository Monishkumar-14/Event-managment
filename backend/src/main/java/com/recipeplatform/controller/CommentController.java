package com.recipeplatform.controller;

import com.recipeplatform.model.Comment;
import com.recipeplatform.model.CommentRequest;
import com.recipeplatform.model.User;
import com.recipeplatform.service.CommentService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/events/{eventId}/comments")  // ✅ FIXED: Changed "event" to "events"
@CrossOrigin(origins = "http://localhost:3000")
public class CommentController {

    @Autowired
    private CommentService commentService;

    // GET /api/events/{eventId}/comments
    @GetMapping
    public ResponseEntity<List<Comment>> getComments(@PathVariable Long eventId) {
        return ResponseEntity.ok(commentService.getCommentsForEvent(eventId));
    }

    // POST /api/events/{eventId}/comments
    @PostMapping
    public ResponseEntity<Comment> postComment(@PathVariable Long eventId,
                                               @AuthenticationPrincipal User user,
                                               @RequestBody CommentRequest commentRequest) {
        Comment savedComment = commentService.postComment(eventId, user, commentRequest);
        return ResponseEntity.ok(savedComment);
    }

    // DELETE /api/events/{eventId}/comments/{commentId}
    @DeleteMapping("/{commentId}")
    public ResponseEntity<Void> deleteComment(@PathVariable Long eventId,
                                                @PathVariable Long commentId,
                                                @AuthenticationPrincipal User user) {
        commentService.deleteComment(commentId, user);
        return ResponseEntity.noContent().build();
    }
}