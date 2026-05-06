package com.practice.backend.service;

import com.practice.backend.common.exception.CustomException;
import com.practice.backend.common.exception.ErrorCode;
import com.practice.backend.domain.Like;
import com.practice.backend.domain.Post;
import com.practice.backend.domain.User;
import com.practice.backend.dto.like.LikeStatusResponse;
import com.practice.backend.repository.LikeRepository;
import com.practice.backend.repository.PostRepository;
import com.practice.backend.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@RequiredArgsConstructor
@Transactional(readOnly = true)
public class LikeService {

    private final LikeRepository likeRepository;
    private final PostRepository postRepository;
    private final UserRepository userRepository;
    private final NotificationService notificationService;

    @Transactional
    public LikeStatusResponse toggle(Long postId, Long userId) {
        Post post = postRepository.findById(postId)
                .orElseThrow(() -> new CustomException(ErrorCode.POST_NOT_FOUND));
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new CustomException(ErrorCode.USER_NOT_FOUND));

        boolean alreadyLiked = likeRepository.findByUserIdAndPostId(userId, postId).isPresent();

        if (alreadyLiked) {
            likeRepository.findByUserIdAndPostId(userId, postId).ifPresent(likeRepository::delete);
        } else {
            likeRepository.save(Like.builder().user(user).post(post).build());
            notificationService.createLikeNotification(user, post);
        }

        long likeCount = likeRepository.countByPostId(postId);
        boolean liked = likeRepository.existsByUserIdAndPostId(userId, postId);
        return new LikeStatusResponse(likeCount, liked);
    }

    public LikeStatusResponse getStatus(Long postId, Long userId) {
        long likeCount = likeRepository.countByPostId(postId);
        boolean liked = likeRepository.existsByUserIdAndPostId(userId, postId);
        return new LikeStatusResponse(likeCount, liked);
    }
}
