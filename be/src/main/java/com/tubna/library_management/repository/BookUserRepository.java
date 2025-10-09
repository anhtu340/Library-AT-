package com.tubna.library_management.repository;

import com.tubna.library_management.model.entity.Book;
import com.tubna.library_management.model.entity.BookUser;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface BookUserRepository extends JpaRepository<BookUser, Long> {
    List<BookUser> findByBook(Book book);
}
