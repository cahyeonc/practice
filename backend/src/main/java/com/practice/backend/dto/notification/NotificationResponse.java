package com.practice.backend.dto.notification;

import com.practice.backend.domain.Notification;
import com.practice.backend.domain.NotificationType;
import lombok.Getter;

import java.time.LocalDateTime;

@Getter
public class NotificationResponse {

    private final Long id;
    private final Long senderId;
    private final String senderUsername;
    private final String senderProfileImage;
    private final NotificationType type;
    private final Long postId;
    private final String postImageUrl;
    private final boolean read;
    private final LocalDateTime createdAt;

    public NotificationResponse(Notification n) {
        this.id = n.getId();
        this.senderId = n.getSender().getId();
        this.senderUsername = n.getSender().getUsername();
        this.senderProfileImage = n.getSender().getProfileImage();
        this.type = n.getType();
        this.postId = n.getPost() != null ? n.getPost().getId() : null;
        this.postImageUrl = n.getPost() != null ? n.getPost().getImageUrl() : null;
        this.read = n.isRead();
        this.createdAt = n.getCreatedAt();
    }
}
