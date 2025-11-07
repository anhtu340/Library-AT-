package com.tubna.library_management.model.dto;

import lombok.Data;

import java.util.Date;

@Data
public class BookDto {
    private Long id;
    private String name;
    private String category;
    private String language;
    private Integer status;
    private Long quantity;
    private Date createdAt;
    private String createdBy;
    private Date modifiedAt;
    private String modifiedBy;
}
