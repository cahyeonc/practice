package com.practice.backend.domain;

import jakarta.persistence.*;
import lombok.*;
import org.hibernate.annotations.CreationTimestamp;

import java.time.LocalDateTime;

@Entity
@Table(name = "users")
@Getter
@NoArgsConstructor(access = AccessLevel.PROTECTED)
@Builder
@AllArgsConstructor
public class User {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(unique = true, nullable = false, length = 30)
    private String username;

    @Column(unique = true, nullable = false)
    private String email;

    @Column(nullable = false)
    private String password;

    private String profileImage;

    @Column(length = 150)
    private String bio;

    @CreationTimestamp
    private LocalDateTime createdAt;

    public void updateProfile(String bio, String profileImage) {
        if (bio != null) this.bio = bio;
        if (profileImage != null) this.profileImage = profileImage;
    }
}
