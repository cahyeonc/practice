package com.practice.backend.dto.user;

import com.practice.backend.domain.User;
import lombok.Getter;

@Getter
public class ProfileResponse {

    private final Long id;
    private final String username;
    private final String profileImage;
    private final String bio;
    private final long postCount;
    private final long followerCount;
    private final long followingCount;
    private final boolean following;

    public ProfileResponse(User user, long postCount, long followerCount, long followingCount, boolean following) {
        this.id = user.getId();
        this.username = user.getUsername();
        this.profileImage = user.getProfileImage();
        this.bio = user.getBio();
        this.postCount = postCount;
        this.followerCount = followerCount;
        this.followingCount = followingCount;
        this.following = following;
    }
}
