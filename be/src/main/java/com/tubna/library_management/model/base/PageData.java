package com.tubna.library_management.model.base;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;
import lombok.Setter;

import java.util.ArrayList;
import java.util.List;

@Getter
@Setter
@AllArgsConstructor
@Builder
public class PageData<T> {
    private List<T> data;
    private Integer total;
    private Integer totalPage;

    public PageData() {
        data = new ArrayList<>();
        total = 0;
        totalPage = 0;
    }
}
