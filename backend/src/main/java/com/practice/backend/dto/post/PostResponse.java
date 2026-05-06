package com.practice.backend.dto.post;

import com.practice.backend.domain.Post;
import lombok.Getter;

import java.time.LocalDateTime;

@Getter
public class PostResponse {

    private final Long id;
    private final Long userId;
    private final String username;
    private final String profileImage;
    private final String imageUrl;
    private final String caption;
    private final LocalDateTime createdAt;
    private final long likeCount;
    private final long commentCount;

    public PostResponse(Post post, long likeCount, long commentCount) {
        this.id = post.getId();
        this.userId = post.getUser().getId();
        this.username = post.getUser().getUsername();
        this.profileImage = post.getUser().getProfileImage();
        this.imageUrl = post.getImageUrl();
        this.caption = post.getCaption();
        this.createdAt = post.getCreatedAt();
        this.likeCount = likeCount;
        this.commentCount = commentCount;
    }
}
