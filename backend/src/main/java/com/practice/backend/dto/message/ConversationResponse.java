package com.practice.backend.dto.message;

import com.practice.backend.domain.Conversation;
import com.practice.backend.domain.User;
import lombok.Getter;

import java.time.LocalDateTime;

@Getter
public class ConversationResponse {

    private final Long id;
    private final Long otherUserId;
    private final String otherUsername;
    private final String otherProfileImage;
    private final String lastMessage;
    private final LocalDateTime lastMessageAt;
    private final long unreadCount;

    public ConversationResponse(Conversation c, User otherUser, long unreadCount) {
        this.id = c.getId();
        this.otherUserId = otherUser.getId();
        this.otherUsername = otherUser.getUsername();
        this.otherProfileImage = otherUser.getProfileImage();
        this.lastMessage = c.getLastMessage();
        this.lastMessageAt = c.getLastMessageAt();
        this.unreadCount = unreadCount;
    }
}
