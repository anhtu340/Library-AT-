package com.tubna.library_management.service;

import com.tubna.library_management.model.Profile;
import com.tubna.library_management.model.base.CommonResponse;
import com.tubna.library_management.model.base.PageData;
import com.tubna.library_management.model.entity.Book;
import com.tubna.library_management.model.entity.BookUser;
import com.tubna.library_management.model.entity.UserEntity;
import com.tubna.library_management.model.enums.CommonStatus;
import com.tubna.library_management.model.req.book.BookBorrowSearchReq;
import com.tubna.library_management.model.req.book.BookReq;
import com.tubna.library_management.model.req.book.BookSearchReq;
import com.tubna.library_management.model.req.book.BorrowReq;
import com.tubna.library_management.model.res.book.ListBookRes;
import com.tubna.library_management.repository.BookRepository;
import com.tubna.library_management.repository.BookUserRepository;
import com.tubna.library_management.repository.UserRepository;
import com.tubna.library_management.repository.jdbc.BookJdbc;
import jakarta.persistence.EntityNotFoundException;
import jakarta.transaction.Transactional;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;

import java.util.Map;

@Slf4j
@Service
@RequiredArgsConstructor
public class BookService extends BaseService {
    private final BookRepository bookRepository;
    private final UserRepository userRepository;
    private final BookUserRepository bookUserRepository;
    private final BookJdbc bookJdbc;

    public CommonResponse<?> create(@Valid BookReq req) {
        try {
            Book entity = dto(req, Book.class);
            entity.setStatus(CommonStatus.ACTIVE.getValue());
            bookRepository.save(entity);
            return CommonResponse.okMessage(msg("success.book.created", req.getName()));
        } catch (Exception e) {
            return CommonResponse.fail(e.getMessage());
        }
    }

    public CommonResponse<?> update(@Valid BookReq req) {
        try {
            Book entity = findById(req.getId());
            update(req, entity);
            bookRepository.save(entity);
            return CommonResponse.okMessage(msg("success.book.updated", req.getName()));

        } catch (Exception e) {
            return CommonResponse.fail(e.getMessage());
        }
    }


    public CommonResponse<?> list(BookSearchReq req) {
        try {
            PageData<ListBookRes> found = bookJdbc.getList(req);
            var data = found.getData().stream()
                    .peek(b -> {
                        int totalQuantity = bookUserRepository.findByBook(findById(b.getId())).stream()
                                .mapToInt(bu -> Math.toIntExact(bu.getQuantity()))
                                .sum();
                        int available = b.getQuantity() - totalQuantity;
                        String availableText = available == 0 ? "Không còn trong kho" : Integer.toString(available);
                        b.setAvailable(availableText);
                    })
                    .toList();
            found.setData(data);
            return CommonResponse.ok(found);
        } catch (Exception e) {
            return CommonResponse.fail(e.getMessage());
        }
    }


    public CommonResponse<?> detail(Long id) {
        try {
            return CommonResponse.ok();

        } catch (Exception e) {
            return CommonResponse.fail(e.getMessage());
        }
    }


    public CommonResponse<?> delete(Long id) {
        try {
            Book entity = findById(id);
            bookRepository.delete(entity);
            return CommonResponse.okMessage(msg("success.book.deleted", entity.getName()));
        } catch (Exception e) {
            return CommonResponse.fail(e.getMessage());
        }
    }

    private Book findById(Long id) {
        return bookRepository.findById(id)
                .orElseThrow(() -> new EntityNotFoundException(msg("error.book.not.found", id)));
    }


    public CommonResponse<?> listBorrow(BookBorrowSearchReq req) {
        try {
            Profile profile = getLoggedUser();
            return CommonResponse.ok(bookJdbc.getListBorrow(req, profile.getId()));
        } catch (Exception e) {
            return CommonResponse.fail(e.getMessage());
        }
    }

    @Transactional(rollbackOn = Exception.class)
    public CommonResponse<?> borrow(BorrowReq req) {
        try {
            Profile profile = getLoggedUser();
            UserEntity user = userRepository.findById(profile.getId())
                    .orElseThrow(() -> new EntityNotFoundException(msg("error.user.not.found", profile.getId())));
            for (BorrowReq.BookBorrow item : req.getBooks()) {
                Book book = bookRepository.findById(item.getId())
                        .orElseThrow(() -> new EntityNotFoundException(msg("error.book.not.found", item.getId())));
                BookUser bookUser = BookUser.builder()
                        .book(book)
                        .user(user)
                        .quantity(item.getQuantity())
                        .expectedReturnAt(req.getExpectedReturnAt())
                        .status(CommonStatus.BORROWED.getValue())
                        .build();
                bookUserRepository.save(bookUser);
            }
            return CommonResponse.okMessage(msg("success.book.borrowed"));
        } catch (Exception e) {
            return CommonResponse.fail(e.getMessage());
        }
    }
}
