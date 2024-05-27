package com.xjd.course.mvccourse.controller.reponse;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class ReturnType {

    private int state;

    private String msg;

    private Object data;

}
