package com.tubna.library_management.model.base;

import com.fasterxml.jackson.annotation.JsonFormat;
import com.fasterxml.jackson.annotation.JsonInclude;
import lombok.Builder;
import lombok.extern.jackson.Jacksonized;

import java.io.Serializable;
import java.time.Instant;
import java.util.List;

@JsonInclude(JsonInclude.Include.NON_NULL)
@Jacksonized
@Builder(toBuilder = true)
public record CommonResponse<T>(
        Integer statusCode,
        String message,
        @JsonFormat(shape = JsonFormat.Shape.STRING,
                pattern = "yyyy-MM-dd HH:mm:ss.SSS",
                timezone = "Asia/Ho_Chi_Minh")
        Instant timestamp,
        T data,
        BaseMeta meta
) implements Serializable {

    public CommonResponse {
        if (timestamp == null) timestamp = Instant.now();
    }

    // ===== Factory methods =====
    public static <T> CommonResponse<T> ok() {
        return CommonResponse.<T>builder()
                .statusCode(BaseStatusCode.SUCCESS.getValue())
                .message(BaseStatusCode.SUCCESS.getName())
                .build();
    }

    public static <T> CommonResponse<T> ok(T data) {
        return CommonResponse.<T>builder()
                .statusCode(BaseStatusCode.SUCCESS.getValue())
                .message(BaseStatusCode.SUCCESS.getName())
                .data(data)
                .build();
    }

    public static <T> CommonResponse<T> okMessage(String message) {
        return CommonResponse.<T>builder()
                .statusCode(BaseStatusCode.SUCCESS.getValue())
                .message(message)
                .build();
    }

    public static <E> CommonResponse<List<E>> page(PageData<E> page, int pageNo, int size) {
        BaseMeta meta = BaseMeta.of(pageNo, size, page.getTotal());
        return CommonResponse.<List<E>>builder()
                .statusCode(BaseStatusCode.SUCCESS.getValue())
                .message(BaseStatusCode.SUCCESS.getName())
                .data(page.getData())
                .meta(meta)
                .build();
    }

    public static <T> CommonResponse<T> fail(String message) {
        return CommonResponse.<T>builder()
                .statusCode(BaseStatusCode.FAILURE.getValue())
                .message(message != null ? message : BaseStatusCode.FAILURE.getName())
                .build();
    }
}
