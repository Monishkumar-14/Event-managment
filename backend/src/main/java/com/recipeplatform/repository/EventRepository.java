package com.recipeplatform.repository;

import com.recipeplatform.model.Event;
import com.recipeplatform.model.Event.Category;
import com.recipeplatform.dto.EventDto;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;
import java.util.List;

@Repository
public interface EventRepository extends JpaRepository<Event, Long> {

    // Finds recipes by category (used in Home.js)
    List<Event> findByCategory(Category category);

    // Finds recipes by title (used in Home.js search)
    List<Event> findByTitleContainingIgnoreCase(String title);
    
    // Finds recipes by user ID (used in original Profile.js)
    List<Event> findByUserId(Long userId);

    // Finds recipes by keyword in title or description (used in Home.js search)
    @Query("SELECT r FROM Event r WHERE LOWER(r.title) LIKE LOWER(CONCAT('%', :keyword, '%')) OR LOWER(r.description) LIKE LOWER(CONCAT('%', :keyword, '%'))")
    List<Event> searchByKeyword(@Param("keyword") String keyword);

    // Gets top-rated events (for a potential future feature)
    @Query("SELECT r FROM Event r LEFT JOIN r.ratings rat GROUP BY r ORDER BY AVG(rat.score) DESC")
    List<Event> getTopRatedEvents();
    
    // Gets all events with average ratings (for Home.js "Discover" feed)
    // --- UPDATED to include counts ---
    @Query("SELECT new com.recipeplatform.dto.EventDto(" +
           "r.id, r.title, r.description, r.imageUrl, r.category, r.user.username, " +
           "AVG(rat.score), " +
           "COUNT(DISTINCT rat.id), " +
           "COUNT(DISTINCT com.id)) " +
           "FROM Event r " +
           "JOIN r.user " +
           "LEFT JOIN r.ratings rat ON rat.event.id = r.id " +
           "LEFT JOIN r.comments com ON com.event.id = r.id " + // Added comment join
           "GROUP BY r.id, r.user.username")
    List<EventDto> findAllEventCardData();

    // Gets all events for one user with average ratings (for Profile.js & Admin)
    // --- UPDATED to include counts ---
    @Query("SELECT new com.recipeplatform.dto.EventDto(" +
           "r.id, r.title, r.description, r.imageUrl, r.category, r.user.username, " +
           "AVG(rat.score), " +
           "COUNT(DISTINCT rat.id), " +
           "COUNT(DISTINCT com.id)) " +
           "FROM Event r " +
           "JOIN r.user " +
           "LEFT JOIN r.ratings rat ON rat.event.id = r.id " +
           "LEFT JOIN r.comments com ON com.event.id = r.id " + // Added comment join
           "WHERE r.user.id = :userId " +
           "GROUP BY r.id, r.user.username " +
           "ORDER BY r.createdAt DESC")
    List<EventDto> findMyEvents(@Param("userId") Long userId);

    // Gets all events from a list of followed user IDs (for Home.js "Following" feed)
    // --- UPDATED to include counts ---
    @Query("SELECT new com.recipeplatform.dto.EventDto(" +
           "r.id, r.title, r.description, r.imageUrl, r.category, r.user.username, " +
           "AVG(rat.score), " +
           "COUNT(DISTINCT rat.id), " +
           "COUNT(DISTINCT com.id)) " +
           "FROM Event r " +
           "JOIN r.user " +
           "LEFT JOIN r.ratings rat ON rat.event.id = r.id " +
           "LEFT JOIN r.comments com ON com.event.id = r.id " + // Added comment join
           "WHERE r.user.id IN :followingIds " + // Filter by followed IDs
           "GROUP BY r.id, r.user.username " +
           "ORDER BY r.createdAt DESC") // Order by newest
    List<EventDto> findEventsByFollowing(@Param("followingIds") List<Long> followingIds);
}