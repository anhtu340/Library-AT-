package com.tubna.library_management.model.req.book;

import com.tubna.library_management.model.req.PageSearchReq;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class BookSearchReq extends PageSearchReq {
    private String fullName;
    private String name;
    private String category;
    private String language;
}
