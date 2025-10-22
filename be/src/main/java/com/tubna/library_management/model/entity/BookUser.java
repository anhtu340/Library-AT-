package com.tubna.library_management.model.entity;

import jakarta.persistence.*;
import jakarta.validation.constraints.NotNull;
import lombok.*;
import org.hibernate.annotations.OnDelete;
import org.hibernate.annotations.OnDeleteAction;
import org.springframework.data.annotation.CreatedDate;
import org.springframework.data.jpa.domain.support.AuditingEntityListener;

import java.time.LocalDate;

@Getter
@Setter
@Entity
@Builder
@NoArgsConstructor
@AllArgsConstructor
@Table(name = "BOOK_USER")
@EntityListeners(AuditingEntityListener.class)
public class BookUser {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "ID", nullable = false)
    private Long id;

    @Column(name = "CODE")
    private String code;

    @NotNull
    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @OnDelete(action = OnDeleteAction.RESTRICT)
    @JoinColumn(name = "USER_ID", nullable = false)
    private UserEntity user;

    @NotNull
    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @OnDelete(action = OnDeleteAction.RESTRICT)
    @JoinColumn(name = "BOOK_ID", nullable = false)
    private Book book;

    @Column(name = "QUANTITY")
    private Long quantity;

    @Column(name = "STATUS")
    private Integer status;

    @Column(name = "EXPECTED_RETURN_AT")
    private LocalDate expectedReturnAt;

    @Column(name = "RETURNED_AT")
    private LocalDate returnedAt;

    @CreatedDate
    @Column(name = "CREATED_AT")
    private LocalDate createdAt;

}