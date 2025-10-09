package com.tubna.library_management.model.res.book;

import com.tubna.library_management.model.res.PageSearchRes;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class ListBookRes extends PageSearchRes {
    private Long id;
    private String name;
    private String category;
    private String language;
    private String imgUrl;
    private String available;
    private Integer quantity;
}
