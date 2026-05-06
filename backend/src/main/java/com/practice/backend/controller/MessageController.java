package com.practice.backend.controller;

import com.practice.backend.common.response.ApiResponse;
import com.practice.backend.dto.message.ConversationResponse;
import com.practice.backend.dto.message.MessageResponse;
import com.practice.backend.security.UserPrincipal;
import com.practice.backend.service.MessageService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/messages")
@RequiredArgsConstructor
public class MessageController {

    private final MessageService messageService;

    @GetMapping("/conversations")
    public ApiResponse<List<ConversationResponse>> getConversations(@AuthenticationPrincipal UserPrincipal principal) {
        return ApiResponse.ok(messageService.getConversations(principal.getId()));
    }

    @PostMapping("/conversations")
    @ResponseStatus(HttpStatus.CREATED)
    public ApiResponse<ConversationResponse> getOrCreateConversation(
            @AuthenticationPrincipal UserPrincipal principal,
            @RequestParam Long otherId) {
        return ApiResponse.ok(messageService.getOrCreateConversation(principal.getId(), otherId));
    }

    @GetMapping("/conversations/{conversationId}")
    public ApiResponse<List<MessageResponse>> getMessages(
            @PathVariable Long conversationId,
            @AuthenticationPrincipal UserPrincipal principal) {
        messageService.markAsRead(conversationId, principal.getId());
        return ApiResponse.ok(messageService.getMessages(conversationId));
    }
}
