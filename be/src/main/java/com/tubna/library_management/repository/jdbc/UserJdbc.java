package com.tubna.library_management.repository.jdbc;

import com.tubna.library_management.model.base.PageData;
import com.tubna.library_management.model.req.user.UserSearchReq;
import com.tubna.library_management.model.res.UserRes;
import com.tubna.library_management.util.DataConvertUtil;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Map;
import java.util.Optional;

@Repository
public class UserJdbc extends BaseRepositoryJdbc {

    // helper
    private String helperString(String str) {
        return DataConvertUtil.normalizeVietnamese(str).toLowerCase();
    }

    public PageData<UserRes> getList(UserSearchReq request) {
        if (request == null) request = new UserSearchReq();

        Map<String, Object> params = initPageableCriteria(request);

        SqlCriteria c = SqlCriteria.from(params)
                .like("u.FULL_NAME_LOWER", "name",
                        helperString(request.getName()), this::helperString)
                .eq("u.ROLE_CODE", "roleCode", request.getRoleCode());

        // Điều kiện cố định đưa chung vào list để criteriaBuilder tự thêm WHERE/AND
        c.clauses().add("u.STATUS=1");

        String where = criteriaBuilder(c.clauses());

        String query = """
                SELECT  u.ID                                                    AS id,
                        u.FIRST_NAME || ' ' || u.LAST_NAME                      AS fullName,
                        u.FIRST_NAME                                            AS firstName,
                        u.LAST_NAME                                             AS lastName,
                        u.AVT_URL                                               AS avtUrl,
                        u.EMAIL                                                 AS email,
                        u.PHONE_NUMBER                                          AS phoneNumber,
                        u.ROLE_CODE                                             AS roleCode,
                        CASE
                                WHEN u.ROLE_CODE = 'USER' THEN 'Người dùng'
                                WHEN u.ROLE_CODE = 'LIBRARIAN' THEN 'Thủ thư'
                                WHEN u.ROLE_CODE = 'ADMIN' THEN 'Quản trị viên'
                                ELSE u.ROLE_CODE
                        END AS roleName,
                        u.STATUS                                          AS status,
                        CASE
                                WHEN u.STATUS = 1 THEN 'Hoạt động'
                                WHEN u.STATUS = 0 THEN 'Không hoạt động'
                                ELSE 'Chưa xác định'
                        END AS statusName,
                        
                        COUNT(*) OVER()                AS total
                FROM SYS_USER u
                %s
                ORDER BY u.CREATED_AT DESC
                OFFSET :offset ROWS FETCH FIRST :size ROWS ONLY
                """.formatted(where);

        List<UserRes> data = findList(query, c.params(), UserRes.class);
        return toPageData(request.getSize(), data);
    }

    public Optional<UserRes> getDetail(Long id) {

        String query = """
                SELECT  u.ID                                                    AS id,
                        u.FIRST_NAME || ' ' || u.LAST_NAME                      AS fullName,
                        u.EMAIL                                                 AS email,
                        u.PHONE_NUMBER                                          AS phoneNumber,
                        CASE
                                WHEN u.ROLE_CODE = 'user' THEN 'Người dùng'
                                WHEN u.ROLE_CODE = 'librarian' THEN 'Thủ thư'
                                WHEN u.ROLE_CODE = 'admin' THEN 'Quản trị viên'
                                ELSE u.ROLE_CODE
                        END AS roleName
                FROM SYS_USER u
                %s
                ORDER BY u.CREATED_AT DESC
                OFFSET :offset ROWS FETCH FIRST :size ROWS ONLY
                """.formatted("WHERE u.ID =:id");

        Optional<UserRes> data = findOne(query, Map.of("id", id), UserRes.class);
        return data;
    }
}
