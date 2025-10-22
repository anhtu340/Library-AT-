package com.tubna.library_management.service;

import com.tubna.library_management.model.Profile;
import com.tubna.library_management.model.base.CommonResponse;
import com.tubna.library_management.model.base.PageData;
import com.tubna.library_management.model.entity.Book;
import com.tubna.library_management.model.entity.BookUser;
import com.tubna.library_management.model.entity.UserEntity;
import com.tubna.library_management.model.enums.CommonStatus;
import com.tubna.library_management.model.req.book.*;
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

import java.time.LocalDate;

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
    public CommonResponse<?> preBorrow(BaseReq req) {
        try {
            Profile profile = getLoggedUser();
            UserEntity user = userRepository.findById(profile.getId())
                    .orElseThrow(() -> new EntityNotFoundException(msg("error.user.not.found", profile.getId())));
            Book book = bookRepository.findById(req.getId())
                    .orElseThrow(() -> new EntityNotFoundException(msg("error.book.not.found", req.getId())));
            book.setQuantity(book.getQuantity() - 1);
            bookRepository.save(book);
            BookUser bookUser = BookUser.builder()
                    .book(book)
                    .user(user)
                    .quantity(1L)
                    .status(CommonStatus.CART.getValue())
                    .build();
            bookUserRepository.save(bookUser);
            return CommonResponse.okMessage(msg("success.book.pre.borrow", book.getName()));
        } catch (Exception e) {
            return CommonResponse.fail(e.getMessage());
        }
    }

    @Transactional(rollbackOn = Exception.class)
    public CommonResponse<?> deletePreBorrow(Long id) {
        try {
            bookUserRepository.deleteById(id);
            return CommonResponse.okMessage(msg("success.book.delete.pre.borrowed"));
        } catch (Exception e) {
            return CommonResponse.fail(e.getMessage());
        }
    }

    @Transactional(rollbackOn = Exception.class)
    public CommonResponse<?> borrow(BorrowReq req) {
        try {
            Long idTempt = null;

            for (Long id : req.getId()) {
                BookUser entity = bookUserRepository.findById(id)
                        .orElseThrow(() -> new EntityNotFoundException(msg("error.book.pre.borrow.not.found")));

                entity.setExpectedReturnAt(LocalDate.now().plusDays(7));
                entity.setStatus(CommonStatus.BORROWED.getValue());

                // Lưu trước để đảm bảo entity đã có ID trong DB
                entity = bookUserRepository.save(entity);

                // Nếu chưa có idTempt -> gán ID đầu tiên
                if (idTempt == null) {
                    idTempt = entity.getId();
                }
                // Set code theo ID đầu tiên
                entity.setCode("AT-" + idTempt);
                bookUserRepository.save(entity);
            }
            return CommonResponse.okMessage(msg("success.book.borrow"));
        } catch (Exception e) {
            return CommonResponse.fail(e.getMessage());
        }
    }

    public CommonResponse<?> preBorrowList() {
        try {
            Profile user = getLoggedUser();
            return CommonResponse.ok(bookJdbc.getListPreBorrow(user.getId()));
        } catch (Exception e) {
            return CommonResponse.fail(e.getMessage());
        }
    }

    public CommonResponse<?> returnBook(Long id) {
        try {
            BookUser entity = bookUserRepository.findById(id)
                    .orElseThrow(() -> new EntityNotFoundException(msg("error.book.pre.borrow.not.found")));
            entity.setStatus(CommonStatus.RETURN_REQUESTED.getValue());
            bookUserRepository.save(entity);
            return CommonResponse.okMessage(msg("success.book.return"));
        } catch (Exception e) {
            return CommonResponse.fail(e.getMessage());
        }
    }

    public CommonResponse<?> confirmBorrowAndReturn(ConfirmBorrowReturnReq req) {
        try {
            BookUser entity = bookUserRepository.findById(req.getId())
                    .orElseThrow(() -> new EntityNotFoundException(msg("error.book.pre.borrow.not.found")));
            Book book = entity.getBook();
            if (req.getIsConfirm()) {
                entity.setStatus(CommonStatus.BORROWED.getValue());
                bookRepository.save(book);
            } else {
                entity.setStatus(CommonStatus.RETURNED.getValue());
                book.setQuantity(book.getQuantity() + 1);
                bookRepository.save(book);
            }
            bookUserRepository.save(entity);
            return CommonResponse.okMessage(msg("success.book.return"));
        } catch (Exception e) {
            return CommonResponse.fail(e.getMessage());
        }
    }
}
