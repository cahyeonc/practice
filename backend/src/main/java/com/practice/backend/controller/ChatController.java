package com.practice.backend.controller;

import com.practice.backend.dto.message.MessageResponse;
import com.practice.backend.dto.message.SendMessageRequest;
import com.practice.backend.security.UserPrincipal;
import com.practice.backend.service.MessageService;
import lombok.RequiredArgsConstructor;
import org.springframework.messaging.handler.annotation.DestinationVariable;
import org.springframework.messaging.handler.annotation.MessageMapping;
import org.springframework.messaging.handler.annotation.SendTo;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.stereotype.Controller;

import java.security.Principal;

@Controller
@RequiredArgsConstructor
public class ChatController {

    private final MessageService messageService;

    @MessageMapping("/chat/{conversationId}")
    @SendTo("/topic/conversation/{conversationId}")
    public MessageResponse sendMessage(
            @DestinationVariable Long conversationId,
            SendMessageRequest request,
            Principal principal) {
        UserPrincipal userPrincipal = (UserPrincipal) ((UsernamePasswordAuthenticationToken) principal).getPrincipal();
        return messageService.saveMessage(conversationId, userPrincipal.getId(), request.getContent());
    }
}
