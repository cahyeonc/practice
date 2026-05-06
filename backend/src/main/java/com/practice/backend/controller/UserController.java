package com.practice.backend.controller;

import com.practice.backend.common.response.ApiResponse;
import com.practice.backend.dto.follow.FollowStatusResponse;
import com.practice.backend.dto.user.ProfileResponse;
import com.practice.backend.dto.user.UpdateProfileRequest;
import com.practice.backend.security.UserPrincipal;
import com.practice.backend.service.FollowService;
import com.practice.backend.service.UserService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/users")
@RequiredArgsConstructor
public class UserController {

    private final UserService userService;
    private final FollowService followService;

    @GetMapping("/{username}")
    public ApiResponse<ProfileResponse> getProfile(
            @PathVariable String username,
            @AuthenticationPrincipal UserPrincipal principal) {
        Long myId = principal != null ? principal.getId() : null;
        return ApiResponse.ok(userService.getProfile(username, myId));
    }

    @PutMapping("/me/profile")
    public ApiResponse<ProfileResponse> updateProfile(
            @AuthenticationPrincipal UserPrincipal principal,
            @Valid @RequestBody UpdateProfileRequest request) {
        return ApiResponse.ok(userService.updateProfile(principal.getId(), request));
    }

    @PostMapping("/{targetUserId}/follow/toggle")
    public ApiResponse<FollowStatusResponse> toggleFollow(
            @PathVariable Long targetUserId,
            @AuthenticationPrincipal UserPrincipal principal) {
        return ApiResponse.ok(followService.toggle(targetUserId, principal.getId()));
    }
}
