package com.practice.backend.dto.like;

import lombok.AllArgsConstructor;
import lombok.Getter;

@Getter
@AllArgsConstructor
public class LikeStatusResponse {
    private long likeCount;
    private boolean liked;
}
