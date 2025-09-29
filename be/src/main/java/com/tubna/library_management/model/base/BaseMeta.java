package com.tubna.library_management.model.base;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class BaseMeta {

    private Integer page;

    private Integer limit;

    private Integer totalItems;

    private Integer totalPages;

    public static BaseMeta of(int page, int size, int total) {
        int totalPage = (size > 0) ? (int) Math.ceil((double) total / size) : 0;
        return new BaseMeta(page, size, total, totalPage);
    }
}
