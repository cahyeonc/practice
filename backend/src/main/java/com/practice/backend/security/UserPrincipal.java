package com.practice.backend.security;

import lombok.AllArgsConstructor;
import lombok.Getter;

// 인증된 사용자 정보를 담는 객체.
// JWT에서 파싱한 userId/username을 여기에 담아두고,
// 컨트롤러에서 @AuthenticationPrincipal로 꺼내쓴다.
@Getter
@AllArgsConstructor
public class UserPrincipal {
    private Long id;
    private String username;
}
