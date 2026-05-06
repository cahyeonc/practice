package com.practice.backend.dto.user;

import jakarta.validation.constraints.Size;
import lombok.Getter;

@Getter
public class UpdateProfileRequest {

    @Size(max = 150, message = "소개는 150자 이내로 입력해주세요.")
    private String bio;
}
