package com.practice.backend.security;

import com.practice.backend.util.JwtUtil;
import lombok.RequiredArgsConstructor;
import org.springframework.messaging.Message;
import org.springframework.messaging.MessageChannel;
import org.springframework.messaging.MessageDeliveryException;
import org.springframework.messaging.simp.stomp.StompCommand;
import org.springframework.messaging.simp.stomp.StompHeaderAccessor;
import org.springframework.messaging.support.ChannelInterceptor;
import org.springframework.messaging.support.MessageHeaderAccessor;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.stereotype.Component;

import java.util.List;

@Component
@RequiredArgsConstructor
public class StompAuthChannelInterceptor implements ChannelInterceptor {

    private final JwtUtil jwtUtil;

    @Override
    public Message<?> preSend(Message<?> message, MessageChannel channel) {
        StompHeaderAccessor accessor = MessageHeaderAccessor.getAccessor(message, StompHeaderAccessor.class);

        if (accessor == null || !StompCommand.CONNECT.equals(accessor.getCommand())) {
            return message;
        }

        String header = accessor.getFirstNativeHeader("Authorization");
        if (header == null || !header.startsWith("Bearer ")) {
            throw new MessageDeliveryException("WebSocket 인증 토큰이 없습니다.");
        }

        String token = header.substring(7);
        if (!jwtUtil.isValid(token)) {
            throw new MessageDeliveryException("유효하지 않은 WebSocket 인증 토큰입니다.");
        }

        UserPrincipal userPrincipal = new UserPrincipal(jwtUtil.getUserId(token), jwtUtil.getUsername(token));
        accessor.setUser(new UsernamePasswordAuthenticationToken(userPrincipal, null, List.of()));

        return message;
    }
}
