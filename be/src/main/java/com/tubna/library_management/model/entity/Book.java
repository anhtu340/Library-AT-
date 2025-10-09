package com.tubna.library_management.model.entity;

import jakarta.persistence.*;
import jakarta.validation.constraints.Size;
import lombok.Getter;
import lombok.Setter;
import org.springframework.data.annotation.CreatedBy;
import org.springframework.data.annotation.CreatedDate;
import org.springframework.data.annotation.LastModifiedBy;
import org.springframework.data.annotation.LastModifiedDate;
import org.springframework.data.jpa.domain.support.AuditingEntityListener;

import java.time.LocalDate;

@Getter
@Setter
@Entity
@Table(name = "BOOK")
@EntityListeners(AuditingEntityListener.class)
public class Book {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "ID", nullable = false)
    private Long id;

    @Size(max = 100)
    @Column(name = "NAME", length = 100)
    private String name;

    @Size(max = 50)
    @Column(name = "CATEGORY", length = 50)
    private String category;

    @Size(max = 10)
    @Column(name = "LANGUAGE", length = 10)
    private String language;

    @Size(max = 100)
    @Column(name = "IMG_URL", length = 100)
    private String imgUrl;

    @Column(name = "STATUS")
    private Integer status;

    @Column(name = "QUANTITY")
    private Long quantity;

    @CreatedDate
    @Column(name = "CREATED_AT")
    private LocalDate createdAt;

    @CreatedBy
    @Size(max = 100)
    @Column(name = "CREATED_BY", length = 100)
    private String createdBy;

    @LastModifiedDate
    @Column(name = "MODIFIED_AT")
    private LocalDate modifiedAt;

    @LastModifiedBy
    @Size(max = 100)
    @Column(name = "MODIFIED_BY", length = 100)
    private String modifiedBy;

}