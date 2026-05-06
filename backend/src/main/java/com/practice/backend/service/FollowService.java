package com.practice.backend.service;

import com.practice.backend.common.exception.CustomException;
import com.practice.backend.common.exception.ErrorCode;
import com.practice.backend.domain.Follow;
import com.practice.backend.domain.User;
import com.practice.backend.dto.follow.FollowStatusResponse;
import com.practice.backend.repository.FollowRepository;
import com.practice.backend.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@RequiredArgsConstructor
@Transactional(readOnly = true)
public class FollowService {

    private final FollowRepository followRepository;
    private final UserRepository userRepository;
    private final NotificationService notificationService;

    @Transactional
    public FollowStatusResponse toggle(Long targetUserId, Long myId) {
        User me = userRepository.findById(myId)
                .orElseThrow(() -> new CustomException(ErrorCode.USER_NOT_FOUND));
        User target = userRepository.findById(targetUserId)
                .orElseThrow(() -> new CustomException(ErrorCode.USER_NOT_FOUND));

        boolean alreadyFollowing = followRepository.findByFollowerIdAndFollowingId(myId, targetUserId).isPresent();

        if (alreadyFollowing) {
            followRepository.findByFollowerIdAndFollowingId(myId, targetUserId).ifPresent(followRepository::delete);
        } else {
            followRepository.save(Follow.builder().follower(me).following(target).build());
            notificationService.createFollowNotification(me, target);
        }

        long followerCount = followRepository.countByFollowingId(targetUserId);
        boolean following = followRepository.existsByFollowerIdAndFollowingId(myId, targetUserId);
        return new FollowStatusResponse(followerCount, following);
    }
}
