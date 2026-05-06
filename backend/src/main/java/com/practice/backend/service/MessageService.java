package com.practice.backend.service;

import com.practice.backend.common.exception.CustomException;
import com.practice.backend.common.exception.ErrorCode;
import com.practice.backend.domain.Conversation;
import com.practice.backend.domain.Message;
import com.practice.backend.domain.User;
import com.practice.backend.dto.message.ConversationResponse;
import com.practice.backend.dto.message.MessageResponse;
import com.practice.backend.repository.ConversationRepository;
import com.practice.backend.repository.MessageRepository;
import com.practice.backend.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
@RequiredArgsConstructor
@Transactional(readOnly = true)
public class MessageService {

    private final ConversationRepository conversationRepository;
    private final MessageRepository messageRepository;
    private final UserRepository userRepository;
    private final NotificationService notificationService;

    @Transactional
    public ConversationResponse getOrCreateConversation(Long myId, Long otherId) {
        Long user1Id = Math.min(myId, otherId);
        Long user2Id = Math.max(myId, otherId);

        Conversation conversation = conversationRepository
                .findByUser1IdAndUser2Id(user1Id, user2Id)
                .orElseGet(() -> {
                    User user1 = userRepository.findById(user1Id)
                            .orElseThrow(() -> new CustomException(ErrorCode.USER_NOT_FOUND));
                    User user2 = userRepository.findById(user2Id)
                            .orElseThrow(() -> new CustomException(ErrorCode.USER_NOT_FOUND));
                    return conversationRepository.save(
                            Conversation.builder().user1(user1).user2(user2).build());
                });

        return toResponse(conversation, myId);
    }

    public List<ConversationResponse> getConversations(Long userId) {
        return conversationRepository.findByUserId(userId).stream()
                .map(c -> toResponse(c, userId))
                .toList();
    }

    public List<MessageResponse> getMessages(Long conversationId) {
        return messageRepository.findByConversationIdOrderByCreatedAtAsc(conversationId).stream()
                .map(MessageResponse::new)
                .toList();
    }

    @Transactional
    public MessageResponse saveMessage(Long conversationId, Long senderId, String content) {
        Conversation conversation = conversationRepository.findById(conversationId)
                .orElseThrow(() -> new CustomException(ErrorCode.CONVERSATION_NOT_FOUND));
        User sender = userRepository.findById(senderId)
                .orElseThrow(() -> new CustomException(ErrorCode.USER_NOT_FOUND));

        // 대화 상대방 찾기 (발신자가 user1이면 수신자는 user2, 그 반대도 마찬가지)
        User receiver = conversation.getUser1().getId().equals(senderId)
                ? conversation.getUser2()
                : conversation.getUser1();

        conversation.updateLastMessage(content);

        MessageResponse response = new MessageResponse(messageRepository.save(
                Message.builder().conversation(conversation).sender(sender).content(content).build()));

        // 수신자에게 알림 생성
        notificationService.createMessageNotification(sender, receiver);

        return response;
    }

    @Transactional
    public void markAsRead(Long conversationId, Long userId) {
        messageRepository.markAsRead(conversationId, userId);
    }

    private ConversationResponse toResponse(Conversation c, Long myId) {
        User other = c.getUser1().getId().equals(myId) ? c.getUser2() : c.getUser1();
        long unreadCount = messageRepository.countByConversationIdAndSenderIdNotAndReadFalse(c.getId(), myId);
        return new ConversationResponse(c, other, unreadCount);
    }
}
