package com.practice.backend.controller;

import com.practice.backend.common.response.ApiResponse;
import com.practice.backend.dto.auth.LoginRequest;
import com.practice.backend.dto.auth.RegisterRequest;
import com.practice.backend.dto.auth.TokenRefreshRequest;
import com.practice.backend.dto.auth.TokenResponse;
import com.practice.backend.dto.auth.UserResponse;
import com.practice.backend.domain.RefreshToken;
import com.practice.backend.service.RefreshTokenService;
import com.practice.backend.service.UserService;
import com.practice.backend.util.JwtUtil;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/auth")
@RequiredArgsConstructor
public class AuthController {

    private final UserService userService;
    private final RefreshTokenService refreshTokenService;
    private final JwtUtil jwtUtil;

    @PostMapping("/register")
    @ResponseStatus(HttpStatus.CREATED)
    public ApiResponse<UserResponse> register(@Valid @RequestBody RegisterRequest request) {
        return ApiResponse.ok(userService.register(request), "회원가입이 완료되었습니다.");
    }

    @PostMapping("/login")
    public ApiResponse<UserResponse> login(@Valid @RequestBody LoginRequest request) {
        return ApiResponse.ok(userService.login(request));
    }

    @PostMapping("/refresh")
    public ApiResponse<TokenResponse> refresh(@RequestBody TokenRefreshRequest request) {
        RefreshToken refreshToken = refreshTokenService.validate(request.getRefreshToken());
        String newAccessToken = jwtUtil.generateToken(refreshToken.getUser());
        return ApiResponse.ok(new TokenResponse(newAccessToken));
    }

    @PostMapping("/logout")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void logout(@RequestBody TokenRefreshRequest request) {
        refreshTokenService.delete(request.getRefreshToken());
    }
}
