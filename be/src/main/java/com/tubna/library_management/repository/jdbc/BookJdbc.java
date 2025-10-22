package com.tubna.library_management.repository.jdbc;

import com.tubna.library_management.model.base.PageData;
import com.tubna.library_management.model.req.book.BookBorrowSearchReq;
import com.tubna.library_management.model.req.book.BookSearchReq;
import com.tubna.library_management.model.res.book.ListBookBorrowRes;
import com.tubna.library_management.model.res.book.ListBookRes;
import com.tubna.library_management.model.res.book.PreBookBorrowRes;
import com.tubna.library_management.util.DataConvertUtil;
import org.springframework.stereotype.Repository;

import java.util.HashMap;
import java.util.List;
import java.util.Map;

@Repository
public class BookJdbc extends BaseRepositoryJdbc {

    // helper
    private String helperString(String str) {
        return DataConvertUtil.normalizeVietnamese(str).toLowerCase();
    }

    public PageData<ListBookRes> getList(BookSearchReq request) {
        if (request == null) request = new BookSearchReq();

        Map<String, Object> params = initPageableCriteria(request);

        SqlCriteria c = SqlCriteria.from(params)
                .like("b.NAME", "name",
                        helperString(request.getName()), this::helperString)
                .like("b.CATEGORY", "category",
                        helperString(request.getCategory()), this::helperString)
                .like("b.LANGUAGE", "language",
                        helperString(request.getLanguage()), this::helperString);

        // Điều kiện cố định đưa chung vào list để criteriaBuilder tự thêm WHERE/AND
        c.clauses().add("b.STATUS=1");

        String where = criteriaBuilder(c.clauses());

        String query = """
                SELECT  b.ID                           AS id,
                        b.NAME                         AS name,
                        b.CATEGORY                     AS category,
                        b.LANGUAGE                     AS language,
                        b.IMG_URL                      AS imgUrl,
                        b.QUANTITY                     AS quantity,
                        COUNT(*) OVER()                AS total
                FROM BOOK b
                %s
                ORDER BY b.CREATED_AT DESC
                OFFSET :offset ROWS FETCH FIRST :size ROWS ONLY
                """.formatted(where);

        List<ListBookRes> data = findList(query, c.params(), ListBookRes.class);
        return toPageData(request.getSize(), data);
    }

    public PageData<ListBookBorrowRes> getListBorrow(BookBorrowSearchReq request, Long userId) {
        if (request == null) request = new BookBorrowSearchReq();

        Map<String, Object> params = initPageableCriteria(request);

        SqlCriteria c = SqlCriteria.from(params)
                .like("b.NAME", "name",
                        helperString(request.getName()), this::helperString)
                .like("b.CATEGORY", "category",
                        helperString(request.getCategory()), this::helperString)
                .like("b.AUTHOR", "language",
                        helperString(request.getAuthorName()), this::helperString);


        if (!request.getIsBorrowingNotUser()) {
            c.clauses().add("bu.USER_ID=" + userId);
        }
        // Điều kiện cố định đưa chung vào list để criteriaBuilder tự thêm WHERE/AND
        if (request.getIsBorrowing()) {
            c.clauses().add("bu.STATUS IN ('2', '3')");
        }
        if (request.getIsOverdue()) {
            c.clauses().add("bu.STATUS = 6");
        }
        if (request.getIsReturn()) {
            c.clauses().add("bu.STATUS = 4");
        } else {
            c.clauses().add("bu.STATUS=4");
        }

        String where = criteriaBuilder(c.clauses());

        String query = """
                SELECT  bu.ID                                                AS id,
                        b.NAME                                               AS name,
                        b.CATEGORY                                           AS category,
                        b.IMG_URL                                            AS imgUrl,
                        bu.QUANTITY                                          AS quantity,
                        to_char(bu.CREATED_AT, 'DD-MM-YYYY')                  AS borrowAt,
                        to_char(bu.EXPECTED_RETURN_AT, 'DD-MM-YYYY')          AS expectedReturnAt,
                        to_char(bu.RETURNED_AT, 'DD-MM-YYYY')                 AS returnedAt,
                        bu.STATUS                                            AS status,
                        COUNT(*) OVER()                                      AS total
                FROM BOOK_USER bu
                JOIN BOOK b ON bu.BOOK_ID = b.ID
                %s
                ORDER BY bu.CREATED_AT DESC
                OFFSET :offset ROWS FETCH FIRST :size ROWS ONLY
                """.formatted(where);

        List<ListBookBorrowRes> data = findList(query, c.params(), ListBookBorrowRes.class);
        return toPageData(request.getSize(), data);
    }

    public List<PreBookBorrowRes> getListPreBorrow(Long userId) {
        String query = """
                SELECT  b.ID                                                 AS id,
                        b.NAME                                               AS name,
                        b.CATEGORY                                           AS category,
                        b.LANGUAGE                                           AS language
                FROM BOOK_USER bu
                JOIN BOOK b ON bu.BOOK_ID = b.ID
                JOIN SYS_USER u ON bu.USER_ID = u.ID
                WHERE u.ID = :userId AND bu.STATUS = 5
                ORDER BY b.ID ASC
                """;

        return findList(query, Map.of("userId", userId), PreBookBorrowRes.class);
    }
}
