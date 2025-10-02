package com.tubna.library_management.model.req;

import jakarta.validation.constraints.Max;
import jakarta.validation.constraints.Min;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class PageSearchReq {
    @Min(0)
    private int page = 0;
    @Min(1)
    @Max(50)
    private int size = 50;
}
