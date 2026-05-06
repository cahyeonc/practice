package com.practice.backend.dto.auth;

import com.practice.backend.domain.User;
import lombok.Getter;

@Getter
public class UserResponse {

    private final Long id;
    private final String username;
    private final String email;
    private final String profileImage;
    private final String bio;
    private final String token;
    private final String refreshToken;

    public UserResponse(User user) {
        this.id = user.getId();
        this.username = user.getUsername();
        this.email = user.getEmail();
        this.profileImage = user.getProfileImage();
        this.bio = user.getBio();
        this.token = null;
        this.refreshToken = null;
    }

    public UserResponse(User user, String token, String refreshToken) {
        this.id = user.getId();
        this.username = user.getUsername();
        this.email = user.getEmail();
        this.profileImage = user.getProfileImage();
        this.bio = user.getBio();
        this.token = token;
        this.refreshToken = refreshToken;
    }
}
