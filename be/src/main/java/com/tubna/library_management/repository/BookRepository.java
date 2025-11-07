package com.tubna.library_management.repository;

import com.tubna.library_management.model.entity.Book;
import com.tubna.library_management.model.entity.UserEntity;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;

import java.util.Optional;

public interface BookRepository extends JpaRepository<Book,Long> {
    @Query(value = """
            SELECT COUNT(*) FROM BOOK
            """, nativeQuery = true)
    Integer totalBook();

    @Query(value = """
            SELECT COUNT(*) FROM BOOK_USER WHERE STATUS IN (2,6)
            """, nativeQuery = true)
    Integer totalBorrow();

    @Query(value = """
            SELECT COUNT(*) FROM BOOK_USER WHERE STATUS = 4
            """, nativeQuery = true)
    Integer totalReturn();
}
