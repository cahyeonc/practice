package com.practice.backend.dto.auth;

import lombok.Getter;

@Getter
public class TokenRefreshRequest {
    private String refreshToken;
}
