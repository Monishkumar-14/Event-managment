package com.recipeplatform.service;

import com.recipeplatform.model.Follow;
import com.recipeplatform.model.User;
import com.recipeplatform.repository.FollowRepository;
import com.recipeplatform.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.Map;

@Service
public class FollowService {

    @Autowired
    private FollowRepository followRepository;

    @Autowired
    private UserRepository userRepository;

    public void followOrganiser(User follower, Long organiserToFollowId) {
        // 1. Check for self-follow
        if (follower.getId().equals(organiserToFollowId)) {
            throw new RuntimeException("You cannot follow yourself.");
        }

        // 2. Find the user to follow
        User organiserToFollow = userRepository.findById(organiserToFollowId)
                .orElseThrow(() -> new RuntimeException("User to follow not found."));

        // 3. Check if they are a COOK or ADMIN
        if (organiserToFollow.getRole() == User.Role.USER) {
            throw new RuntimeException("You can only follow users with the ORGANISER or ADMIN role.");
        }

        // 4. Check if already following
        if (followRepository.existsByFollowerIdAndFollowingId(follower.getId(), organiserToFollowId)) {
            throw new RuntimeException("You are already following this user.");
        }

        // 5. Create and save the follow
        Follow follow = new Follow();
        follow.setFollower(follower);
        follow.setFollowing(organiserToFollow);
        followRepository.save(follow);
    }

    public void unfollowOrganiser(User follower, Long organiserToUnfollowId) {
        // Find the follow relationship
        Follow follow = followRepository.findByFollowerIdAndFollowingId(follower.getId(), organiserToUnfollowId)
                .orElseThrow(() -> new RuntimeException("You are not following this user."));
        
        // Delete it
        followRepository.delete(follow);
    }

    public Map<String, Boolean> checkFollowStatus(User follower, Long cookId) {
        boolean isFollowing = followRepository.existsByFollowerIdAndFollowingId(follower.getId(), cookId);
        return Map.of("isFollowing", isFollowing);
    }

    // --- ADDED ---
    /**
     * Gets the total number of followers for the currently authenticated user.
     */
    public Long getFollowerCount(User user) {
        return followRepository.countByFollowingId(user.getId());
    }
}