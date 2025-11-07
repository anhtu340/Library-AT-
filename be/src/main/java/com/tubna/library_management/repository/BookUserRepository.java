package com.tubna.library_management.repository;

import com.tubna.library_management.model.entity.Book;
import com.tubna.library_management.model.entity.BookUser;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.util.List;

public interface BookUserRepository extends JpaRepository<BookUser, Long> {
    List<BookUser> findByBook(Book book);

    @Query("""
                SELECT bu FROM BookUser bu
                JOIN FETCH bu.book
                WHERE bu.code = :code
            """)
    List<BookUser> findAllByCode(@Param("code") String code);

}
