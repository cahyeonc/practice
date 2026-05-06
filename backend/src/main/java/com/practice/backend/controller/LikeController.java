package com.practice.backend.controller;

import com.practice.backend.common.response.ApiResponse;
import com.practice.backend.dto.like.LikeStatusResponse;
import com.practice.backend.security.UserPrincipal;
import com.practice.backend.service.LikeService;
import lombok.RequiredArgsConstructor;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/posts/{postId}/likes")
@RequiredArgsConstructor
public class LikeController {

    private final LikeService likeService;

    @PostMapping("/toggle")
    public ApiResponse<LikeStatusResponse> toggle(
            @PathVariable Long postId,
            @AuthenticationPrincipal UserPrincipal principal) {
        return ApiResponse.ok(likeService.toggle(postId, principal.getId()));
    }

    @GetMapping("/status")
    public ApiResponse<LikeStatusResponse> getStatus(
            @PathVariable Long postId,
            @AuthenticationPrincipal UserPrincipal principal) {
        return ApiResponse.ok(likeService.getStatus(postId, principal.getId()));
    }
}
