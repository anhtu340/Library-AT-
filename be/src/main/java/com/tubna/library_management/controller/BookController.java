package com.tubna.library_management.controller;


import com.tubna.library_management.model.base.CommonResponse;
import com.tubna.library_management.model.req.book.*;
import com.tubna.library_management.service.BookService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/book")
@RequiredArgsConstructor
public class BookController {
    private final BookService bookService;

    @PostMapping()
    public CommonResponse<?> create(@Valid @RequestBody BookReq req) {
        return bookService.create(req);
    }

    @GetMapping("/{id}")
    public CommonResponse<?> detail(@PathVariable Long id) {
        return bookService.detail(id);
    }

    @GetMapping("/get-list")
    public CommonResponse<?> list(@RequestBody BookSearchReq req) {
        return bookService.list(req);
    }

    @PutMapping()
    public CommonResponse<?> update(@Valid @RequestBody BookReq req) {
        return bookService.update(req);
    }

    @DeleteMapping("/{id}")
    public CommonResponse<?> delete(@PathVariable("id") Long id) {
        return bookService.delete(id);
    }

    @PostMapping("/pre-borrow")
    public CommonResponse<?> preBorrow(@RequestBody BaseReq req) {
        return bookService.preBorrow(req);
    }

    @GetMapping("/pre-borrow/list")
    public CommonResponse<?> preBorrow() {
        return bookService.preBorrowList();
    }

    @DeleteMapping("/pre-borrow/{id}")
    public CommonResponse<?> deletePreBorrow(@PathVariable("id") Long id) {
        return bookService.deletePreBorrow(id);
    }

    @PostMapping("/borrow")
    public CommonResponse<?> borrow(@RequestBody BorrowReq req) {
        return bookService.borrow(req);
    }

    @GetMapping("/borrow/list")
    public CommonResponse<?> listBorrow(@RequestBody BookBorrowSearchReq req) {
        return bookService.listBorrow(req);
    }

    @PostMapping("/return")
    public CommonResponse<?> returnBook(@RequestBody BaseReq req) {
        return bookService.returnBook(req.getId());
    }


}
