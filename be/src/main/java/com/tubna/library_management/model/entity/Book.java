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
import java.util.Date;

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

    @Column(name = "NAME")
    private String name;

    @Column(name = "AUTHOR_NAME")
    private String authorName;

    @Column(name = "YOP")
    private Date yop;

    @Column(name = "NAME_LOWER")
    private String nameLower;

    @Column(name = "CATEGORY")
    private String category;

    @Column(name = "CATEGORY_LOWER")
    private String categoryLower;

    @Column(name = "LANGUAGE_LOWER")
    private String languageLower;

    @Column(name = "LANGUAGE")
    private String language;

    @Column(name = "IMG_URL")
    private String imgUrl;

    @Column(name = "STATUS")
    private Integer status;

    @Column(name = "QUANTITY")
    private Long quantity;

    @CreatedDate
    @Column(name = "CREATED_AT")
    private Date createdAt;

    @CreatedBy
    @Column(name = "CREATED_BY")
    private String createdBy;

    @LastModifiedDate
    @Column(name = "MODIFIED_AT")
    private Date modifiedAt;

    @LastModifiedBy
    @Column(name = "MODIFIED_BY")
    private String modifiedBy;

}