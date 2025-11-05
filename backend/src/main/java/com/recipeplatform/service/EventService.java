package com.recipeplatform.service;

import com.recipeplatform.dto.EventDto;
import com.recipeplatform.model.Event;
import com.recipeplatform.model.User;
import com.recipeplatform.repository.FollowRepository;
import com.recipeplatform.repository.EventRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.time.LocalDateTime;
import java.util.List;
import java.util.ArrayList;
import java.util.Optional;

@Service
public class EventService {

    @Autowired
    private EventRepository eventRepository;

    @Autowired
    private FollowRepository followRepository;

    public Event createEvent(Event event) {
        // Ensure timestamps are set on creation
        event.setCreatedAt(LocalDateTime.now());
        event.setUpdatedAt(LocalDateTime.now());
        return eventRepository.save(event);
    }

    /**
     * Gets all recipes for the "Discover" feed.
     */
    public List<EventDto> getAllEvents() {
        return eventRepository.findAllEventCardData();
    }

    /**
     * Gets a single, full Event object (for Event Detail page).
     */
    public Optional<Event> getEventById(Long id) {
        return eventRepository.findById(id);
    }

    public List<Event> getEventsByCategory(Event.Category category) {
        return eventRepository.findByCategory(category);
    }

    /**
     * Gets all recipes for the currently logged-in user (for Profile page).
     */
    public List<EventDto> getMyEvents(User user) {
        return eventRepository.findMyEvents(user.getId());
    }
    
    /**
     * Gets all recipes for a specific user ID (for Admin Dashboard).
     */
    public List<EventDto> getEventsByUserId(Long userId) {
        return eventRepository.findMyEvents(userId);
    }

    public List<Event> searchEvents(String keyword) {
        return eventRepository.searchByKeyword(keyword);
    }

    public Event updateEvent(Event event) {
        // Ensure update timestamp is set
        event.setUpdatedAt(LocalDateTime.now());
        return eventRepository.save(event);
    }

    public void deleteEvent(Long id) {
        eventRepository.deleteById(id);
    }

    public List<Event> getTopRatedEvents() {
        return eventRepository.getTopRatedEvents();
    }

    /**
     * Gets all events from users the current user follows (for "Following" feed).
     */
    public List<EventDto> getFeedForUser(User user) {
        // 1. Find all IDs the user follows
        List<Long> followingIds = followRepository.findFollowingIdsByFollowerId(user.getId());

        // 2. If they follow no one, return an empty list
        if (followingIds.isEmpty()) {
            return new ArrayList<>();
        }

        // 3. Fetch events from those IDs
        return eventRepository.findEventsByFollowing(followingIds);
    }
}