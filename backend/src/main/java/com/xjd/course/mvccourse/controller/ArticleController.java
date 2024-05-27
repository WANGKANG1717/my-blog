package com.xjd.course.mvccourse.controller;


import com.xjd.course.mvccourse.controller.reponse.ArticleDetailResponse;
import com.xjd.course.mvccourse.controller.reponse.ReturnType;
import com.xjd.course.mvccourse.controller.request.CreateArticleRequest;
import com.xjd.course.mvccourse.model.Article;
import com.xjd.course.mvccourse.service.ArticleService;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RestController;

import javax.annotation.Resource;
import javax.persistence.EntityNotFoundException;
import java.util.ArrayList;
import java.util.List;

@RestController
public class ArticleController {

    @Resource
    ArticleService articleService;

    /**
     * 创建稿件
     * @param createArticleRequest 稿件内容
     * @return 稿件id
     */
    @PostMapping("/article")
    public ReturnType createArticle(@RequestBody CreateArticleRequest createArticleRequest) {
        Long id = articleService.createArticle(createArticleRequest.getTitle(), createArticleRequest.getContent());
        return ReturnType.builder().state(200).msg("成功创建稿件").data(id).build();
    }

    /**
     * 获取稿件列表
     * @return 稿件列表
     */
    @GetMapping("/articles")
    public ReturnType getArticles() {
        List<Article> list = articleService.getAllArticles();
        List<ArticleDetailResponse> ret = new ArrayList<>();
        for(Article a : list) {
            ret.add(new ArticleDetailResponse(a.getId(), a.getTitle(), a.getContent(), a.getCreateTime(), a.getUpdateTime()));
        }
        return ReturnType.builder().state(200).msg("成功获取稿件列表").data(ret).build();
    }

    /**
     * 获取稿件
     * @param id 稿件id
     * @return 稿件
     */
    @GetMapping("/article")
    public ReturnType getArticle(Long id) {
        try {
            Article article = articleService.getArticle(id);
            ArticleDetailResponse articleDetailResponse = new ArticleDetailResponse(article.getId(), article.getTitle(), article.getContent(), article.getCreateTime(), article.getUpdateTime());
            return ReturnType.builder().state(200).msg("成功获取稿件" + id).data(articleDetailResponse).build();
        } catch (EntityNotFoundException e) {
            return ReturnType.builder().state(404).msg("未找到稿件" + id).build();
        }
    }

}
