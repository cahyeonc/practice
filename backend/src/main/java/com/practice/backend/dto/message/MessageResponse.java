package com.practice.backend.dto.message;

import com.practice.backend.domain.Message;
import lombok.Getter;

import java.time.LocalDateTime;

@Getter
public class MessageResponse {

    private final Long id;
    private final Long conversationId;
    private final Long senderId;
    private final String senderUsername;
    private final String content;
    private final boolean read;
    private final LocalDateTime createdAt;

    public MessageResponse(Message m) {
        this.id = m.getId();
        this.conversationId = m.getConversation().getId();
        this.senderId = m.getSender().getId();
        this.senderUsername = m.getSender().getUsername();
        this.content = m.getContent();
        this.read = m.isRead();
        this.createdAt = m.getCreatedAt();
    }
}
