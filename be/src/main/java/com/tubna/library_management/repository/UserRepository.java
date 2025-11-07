package com.tubna.library_management.repository;

import com.tubna.library_management.model.entity.UserEntity;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;

import java.util.Optional;

public interface UserRepository extends JpaRepository<UserEntity, Long> {
    Optional<UserEntity> findByEmail(String email);

    @Query(value = """
            SELECT COUNT(*) FROM SYS_USER
            """, nativeQuery = true)
    Integer totalUser();

    @Query(value = """
            SELECT COUNT(*) FROM SYS_USER WHERE ROLE_CODE = 'LIBRARIAN'
            """, nativeQuery = true)
    Integer totalLibrarian();

}
