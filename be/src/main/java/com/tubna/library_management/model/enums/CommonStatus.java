package com.tubna.library_management.model.enums;

import com.fasterxml.jackson.annotation.JsonCreator;
import lombok.Getter;

public enum CommonStatus {
    ACTIVE(1, "Hoạt động"),
    BORROWED(2, "Đang mươn"),
    RETURN_REQUESTED(3, "Gửi yêu cầu trả sách"),
    RETURNED(4, "Đã trả"),
    CART(5, "Sản phẩm trong giỏ hàng"),
    OVERDUE(6, "Quá hạn"),
    WAIT_FOR_CONFIRMATION(7, "Chờ xác nhận"),
    INACTIVE(0, "Không hoạt động");

    @Getter
    private final int value;

    @Getter
    private final String name;

    CommonStatus(int value, String name) {
        this.name = name;
        this.value = value;
    }

    @JsonCreator
    public static CommonStatus fromValue(int value) {
        for (CommonStatus v : CommonStatus.values()) {
            if (v.getValue() == value) {
                return v;
            }
        }

        return CommonStatus.INACTIVE;
    }

    @JsonCreator
    public static CommonStatus fromName(String name) {
        for (CommonStatus n : CommonStatus.values()) {
            if (n.getName() == name) {
                return n;
            }
        }

        return null;
    }
}
