package com.recipeplatform.dto;

import com.recipeplatform.model.Event;

public class EventDto {

    private Long id;
    private String title;
    private String description;
    private String imageUrl;
    private Event.Category category;
    private String username;
    private Double averageRating;
    private Long ratingCount;
    private Long commentCount;

    // Constructor matching the JPQL query
    public EventDto(Long id, String title, String description, String imageUrl, 
                    Event.Category category, String username, Double averageRating,
                    Long ratingCount, Long commentCount) {
        this.id = id;
        this.title = title;
        this.description = description;
        this.imageUrl = imageUrl;
        this.category = category;
        this.username = username;
        this.averageRating = (averageRating == null) ? 0.0 : averageRating;
        this.ratingCount = (ratingCount == null) ? 0L : ratingCount;
        this.commentCount = (commentCount == null) ? 0L : commentCount;
    }

    // Getters and Setters
    public Long getId() { 
        return id; 
    }
    
    public void setId(Long id) { 
        this.id = id; 
    }

    public String getTitle() { 
        return title; 
    }
    
    public void setTitle(String title) { 
        this.title = title; 
    }

    public String getDescription() { 
        return description; 
    }
    
    public void setDescription(String description) { 
        this.description = description; 
    }

    public String getImageUrl() { 
        return imageUrl; 
    }
    
    public void setImageUrl(String imageUrl) { 
        this.imageUrl = imageUrl; 
    }

    public Event.Category getCategory() { 
        return category; 
    }
    
    public void setCategory(Event.Category category) { 
        this.category = category; 
    }

    public String getUsername() { 
        return username; 
    }
    
    public void setUsername(String username) { 
        this.username = username; 
    }

    public Double getAverageRating() { 
        return averageRating; 
    }
    
    public void setAverageRating(Double averageRating) { 
        this.averageRating = averageRating; 
    }

    public Long getRatingCount() { 
        return ratingCount; 
    }
    
    public void setRatingCount(Long ratingCount) { 
        this.ratingCount = ratingCount; 
    }

    public Long getCommentCount() { 
        return commentCount; 
    }
    
    public void setCommentCount(Long commentCount) { 
        this.commentCount = commentCount; 
    }
}