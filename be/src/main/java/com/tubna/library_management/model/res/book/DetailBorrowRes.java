package com.tubna.library_management.model.res.book;

import com.fasterxml.jackson.annotation.JsonFormat;
import lombok.*;

import java.util.Date;

@Getter
@Setter
@Builder
@AllArgsConstructor
@NoArgsConstructor
public class DetailBorrowRes {
    private Long id;
    private String name;
    private String category;
    private String language;
    private String authorName;
    @JsonFormat(shape = JsonFormat.Shape.STRING, pattern = "dd/MM/yyyy")
    private Date yop;
    @Builder.Default
    private Integer quantity = 1;
}
