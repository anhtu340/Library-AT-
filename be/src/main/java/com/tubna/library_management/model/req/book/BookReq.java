package com.tubna.library_management.model.req.book;

import com.fasterxml.jackson.annotation.JsonFormat;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;
import lombok.Getter;
import lombok.Setter;
import org.springframework.format.annotation.DateTimeFormat;
import org.springframework.web.multipart.MultipartFile;

import java.util.Date;

@Getter
@Setter
public class BookReq {
    private Long id;
    @NotBlank(message = "Tên sách không thể để trống")
    private String name;
    private String category;
    private String language;
    private MultipartFile file;
    @Min(value = 1, message = "Số lượng ít nhất là 1")
    private Integer quantity;
    private String authorName;
    @DateTimeFormat(pattern = "yyyy-MM-dd")
    private Date yop;
}
