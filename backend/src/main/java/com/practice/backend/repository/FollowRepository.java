package com.practice.backend.repository;

import com.practice.backend.domain.Follow;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;

public interface FollowRepository extends JpaRepository<Follow, Long> {

    Optional<Follow> findByFollowerIdAndFollowingId(Long followerId, Long followingId);
    boolean existsByFollowerIdAndFollowingId(Long followerId, Long followingId);
    long countByFollowingId(Long followingId); // 팔로워 수 (나를 팔로우하는 사람)
    long countByFollowerId(Long followerId);   // 팔로잉 수 (내가 팔로우하는 사람)
}
