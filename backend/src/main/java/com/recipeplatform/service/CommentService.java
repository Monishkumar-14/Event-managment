package com.recipeplatform.service;

import com.recipeplatform.model.Comment;
import com.recipeplatform.model.CommentRequest;
import com.recipeplatform.model.Event;
import com.recipeplatform.model.User;
import com.recipeplatform.repository.CommentRepository;
import com.recipeplatform.repository.EventRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.access.AccessDeniedException; // <-- IMPORT
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class CommentService {

    @Autowired
    private CommentRepository commentRepository;

    @Autowired
    private EventRepository eventRepository;

    public List<Comment> getCommentsForEvent(Long eventId) {
        return commentRepository.findAllByEventId(eventId);
    }

    public Comment postComment(Long eventId, User user, CommentRequest commentRequest) {
        Event event = eventRepository.findById(eventId)
                .orElseThrow(() -> new RuntimeException("Event not found"));
        
        Comment comment = new Comment();
        comment.setContent(commentRequest.content());
        comment.setEvent(event);
        comment.setUser(user);
        
        return commentRepository.save(comment);
    }

    public List<Comment> getCommentsByUser(User user) {
        return commentRepository.findByUserIdWithEvent(user.getId());
    }

    public void deleteComment(Long commentId, User user) {
        Comment comment = commentRepository.findById(commentId)
                .orElseThrow(() -> new RuntimeException("Comment not found"));

        // Security Check: Allow if user is author OR user is an ADMIN
        if (!comment.getUser().getId().equals(user.getId()) && 
            !user.getRole().equals(User.Role.ADMIN)) {
            throw new AccessDeniedException("You are not authorized to delete this comment");
        }

        commentRepository.delete(comment);
    }
}
