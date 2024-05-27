package com.xjd.course.mvccourse.service;


import com.xjd.course.mvccourse.model.Article;
import com.xjd.course.mvccourse.repository.ArticleRepository;
import org.springframework.stereotype.Service;

import javax.annotation.Resource;
import javax.transaction.Transactional;
import java.time.LocalDateTime;
import java.util.List;

@Service
public class ArticleService {

    @Resource
    private ArticleRepository articleRepository;

    /**
     * 创建稿件
     * @param title 标题
     * @param content 内容
     * @return 稿件
     */
    @Transactional
    public Long createArticle(String title, String content) {
        Article article = Article.builder()
                .title(title)
                .content(content)
                .createTime(LocalDateTime.now())
                .updateTime(LocalDateTime.now())
                .build();
        Article ret = articleRepository.save(article);
        return ret.getId();
    }

    /**
     * 查询所有稿件
     * @return 稿件列表
     */
    public List<Article> getAllArticles() {
        return articleRepository.findAll();
    }

    /**
     * 查询单个稿件
     * @param id 主键序号
     * @return 稿件
     */
    public Article getArticle(Long id) {
        return articleRepository.getById(id);
    }


}
