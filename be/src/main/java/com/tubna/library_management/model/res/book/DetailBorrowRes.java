package com.tubna.library_management.model.res.book;

import lombok.*;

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
    @Builder.Default
    private Integer quantity = 1;
}
