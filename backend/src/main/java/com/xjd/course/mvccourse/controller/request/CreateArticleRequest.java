package com.xjd.course.mvccourse.controller.request;


import io.swagger.v3.oas.annotations.media.Schema;
import lombok.*;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class CreateArticleRequest {

    @Schema(description = "标题")
    private String title;

    @Schema(description = "内容")
    private String content;

}
