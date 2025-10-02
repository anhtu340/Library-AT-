package com.tubna.library_management.repository.jdbc;

import com.google.common.base.CaseFormat;
import com.tubna.library_management.model.base.PageData;
import com.tubna.library_management.model.req.PageSearchReq;
import com.tubna.library_management.model.res.PageSearchRes;
import org.apache.commons.text.StringSubstitutor;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.jdbc.core.BeanPropertyRowMapper;
import org.springframework.jdbc.core.RowMapper;
import org.springframework.jdbc.core.namedparam.NamedParameterJdbcTemplate;
import org.springframework.stereotype.Service;
import org.springframework.util.CollectionUtils;

import java.util.*;

@Service
public class BaseRepositoryJdbc {
    @Autowired
    private NamedParameterJdbcTemplate namedParameterJdbcTemplate;

    // ===== Builders =====
    protected String criteriaBuilder(List<String> criteria) {
        return (criteria == null || criteria.isEmpty())
                ? ""
                : "WHERE " + String.join(" AND ", criteria);
    }

    protected String joinBuilder(List<String> joins) {
        return (joins == null || joins.isEmpty())
                ? ""
                : String.join(" ", joins);
    }

    protected String orderBuilder(List<String> sorts) {
        if (CollectionUtils.isEmpty(sorts)) return "";
        List<String> parts = new ArrayList<>();

        for (String str : sorts) {
            if (str == null || str.isBlank()) continue;

            String[] array = str.trim().split("\\s*:\\s*");
            if (array.length != 2) continue;


            String column = CaseFormat.LOWER_CAMEL.to(CaseFormat.UPPER_UNDERSCORE, array[0]);

            String dir = array[1];
            dir = "DESC".equalsIgnoreCase(dir) ? "DESC" : "ASC"; // whitelist

            if (!column.matches("^[A-Z0-9_\\.]+$")) {
                throw new IllegalArgumentException("Invalid sort column: " + column);
            }
            parts.add(column + " " + dir);
        }
        if (parts.isEmpty()) return "";
        return "ORDER BY " + String.join(", ", parts) + " ";
    }

    // ===== Query helpers =====
    String bindingQuery(String template, Map<String, Object> params) {
        return StringSubstitutor.replace(template, params);
    }

    protected <T> List<T> findList(String query, Map<String, Object> params, Class<T> clazz) {
        return namedParameterJdbcTemplate.query(query, params, new BeanPropertyRowMapper<>(clazz));
    }

    protected <T> List<T> findList(String query, Map<String, Object> params, RowMapper<T> rowMapper) {
        return namedParameterJdbcTemplate.query(query, params, rowMapper);
    }

    protected <T> Optional<T> findOne(String query, Map<String, Object> params, Class<T> clazz) {
        List<T> list = namedParameterJdbcTemplate.query(query, params, new BeanPropertyRowMapper<>(clazz));
        return list.stream().findFirst();
    }

    protected boolean executeNonQuery(String query, Map<String, Object> params) {
        return namedParameterJdbcTemplate.update(query, params) > 0;
    }

    // ===== Paging =====
    public <T extends PageSearchRes> PageData<T> toPageData(int size, List<T> data) {
        var pageData = new PageData<T>();
        if (data == null || data.isEmpty()) {
            pageData.setData(List.of());
            pageData.setTotal(0);
            pageData.setTotalPage(0);
            return pageData;
        }

        long total = Optional.ofNullable(data.getFirst().getTotal()).orElse(0L);
        int safeSize = Math.max(size, 1);

        long totalPage = Math.ceilDiv(total, safeSize);

        pageData.setData(data);
        pageData.setTotal((int) Math.min(Integer.MAX_VALUE, total));
        pageData.setTotalPage((int) Math.min(Integer.MAX_VALUE, totalPage));
        return pageData;
    }


    protected Map<String, Object> initPageableCriteria(PageSearchReq request) {
        Map<String, Object> criteria = new HashMap<>();
        int page = Math.max(0, request.getPage());
        int size = Math.max(1, request.getSize());

        criteria.put("offset", page * size);
        criteria.put("size", size);
        return criteria;
    }
}
