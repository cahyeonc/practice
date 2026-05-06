package com.practice.backend.service;

import com.practice.backend.common.exception.CustomException;
import com.practice.backend.common.exception.ErrorCode;
import com.practice.backend.domain.Notification;
import com.practice.backend.domain.NotificationType;
import com.practice.backend.domain.Post;
import com.practice.backend.domain.User;
import com.practice.backend.dto.notification.NotificationResponse;
import com.practice.backend.repository.NotificationRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
@RequiredArgsConstructor
@Transactional(readOnly = true)
public class NotificationService {

    private final NotificationRepository notificationRepository;

    @Transactional
    public void createLikeNotification(User sender, Post post) {
        if (sender.getId().equals(post.getUser().getId())) return;
        notificationRepository.save(Notification.builder()
                .receiver(post.getUser())
                .sender(sender)
                .type(NotificationType.LIKE)
                .post(post)
                .build());
    }

    @Transactional
    public void createCommentNotification(User sender, Post post) {
        if (sender.getId().equals(post.getUser().getId())) return;
        notificationRepository.save(Notification.builder()
                .receiver(post.getUser())
                .sender(sender)
                .type(NotificationType.COMMENT)
                .post(post)
                .build());
    }

    @Transactional
    public void createFollowNotification(User sender, User receiver) {
        if (sender.getId().equals(receiver.getId())) return;
        notificationRepository.save(Notification.builder()
                .receiver(receiver)
                .sender(sender)
                .type(NotificationType.FOLLOW)
                .build());
    }

    @Transactional
    public void createMessageNotification(User sender, User receiver) {
        if (sender.getId().equals(receiver.getId())) return;
        notificationRepository.save(Notification.builder()
                .receiver(receiver)
                .sender(sender)
                .type(NotificationType.MESSAGE)
                .build());
    }

    public List<NotificationResponse> getNotifications(Long userId) {
        return notificationRepository.findByReceiverIdOrderByCreatedAtDesc(userId).stream()
                .map(NotificationResponse::new)
                .toList();
    }

    public long getUnreadCount(Long userId) {
        return notificationRepository.countByReceiverIdAndReadFalse(userId);
    }

    @Transactional
    public void markAsRead(Long notificationId) {
        Notification notification = notificationRepository.findById(notificationId)
                .orElseThrow(() -> new CustomException(ErrorCode.NOTIFICATION_NOT_FOUND));
        notification.markAsRead();
    }

    @Transactional
    public void markAllAsRead(Long userId) {
        notificationRepository.markAllAsRead(userId);
    }
}
