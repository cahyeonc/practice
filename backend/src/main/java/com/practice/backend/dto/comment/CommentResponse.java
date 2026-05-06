package com.practice.backend.dto.comment;

import com.practice.backend.domain.Comment;
import lombok.Getter;

import java.time.LocalDateTime;

@Getter
public class CommentResponse {
    private final Long id;
    private final Long userId;
    private final String username;
    private final String profileImage;
    private final String content;
    private final LocalDateTime createdAt;

    public CommentResponse(Comment comment) {
        this.id = comment.getId();
        this.userId = comment.getUser().getId();
        this.username = comment.getUser().getUsername();
        this.profileImage = comment.getUser().getProfileImage();
        this.content = comment.getContent();
        this.createdAt = comment.getCreatedAt();
    }
}
