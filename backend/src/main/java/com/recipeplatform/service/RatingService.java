package com.recipeplatform.service;

import com.recipeplatform.model.Rating;
import com.recipeplatform.model.RatingRequest;
import com.recipeplatform.model.Event;
import com.recipeplatform.model.User;
import com.recipeplatform.repository.RatingRepository;
import com.recipeplatform.repository.EventRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.Map;
import java.util.Optional;
import java.util.List;

@Service
public class RatingService {

    @Autowired
    private RatingRepository ratingRepository;

    @Autowired
    private EventRepository eventRepository;

    public Rating submitRating(Long eventId, User user, RatingRequest ratingRequest) {
        // Find if the user already rated this event
        Optional<Rating> existingRating = ratingRepository.findByEventIdAndUserId(eventId, user.getId());

        Rating rating;
        if (existingRating.isPresent()) {
            // Update existing rating
            rating = existingRating.get();
        } else {
            // Create a new rating
            rating = new Rating();
            Event event = eventRepository.findById(eventId)
                    .orElseThrow(() -> new RuntimeException("Event not found"));
            rating.setEvent(event);
            rating.setUser(user);
        }
        
        rating.setScore(ratingRequest.score());
        return ratingRepository.save(rating);
    }

    public Map<String, Double> getAverageRating(Long eventId) {
        Double avg = ratingRepository.getAverageRatingByEventId(eventId);
        // Handle cases where there are no ratings yet
        if (avg == null) {
            avg = 0.0;
        }
        return Map.of("averageRating", avg);
    }

    public List<Rating> getRatingsByUser(User user) {
        return ratingRepository.findByUserIdWithEvent(user.getId());
    }
}