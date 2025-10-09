package com.tubna.library_management.repository;

import com.tubna.library_management.model.entity.Book;
import com.tubna.library_management.model.entity.UserEntity;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;

public interface BookRepository extends JpaRepository<Book,Long> {
}
