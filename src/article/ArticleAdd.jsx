import React, { useState, useEffect } from 'react';
import {useNavigate, useParams} from 'react-router-dom';
import axios from 'axios';
import jsonData from "./ArticleDetail.json";
import './ArticleAdd.css';

// 引入 wangEditor 富文本编辑器
import '@wangeditor/editor/dist/css/style.css' // 引入 css
import { Editor,  } from '@wangeditor/editor-for-react'
import {  Toolbar } from '@wangeditor/editor-for-react'
// import { IDomEditor, IEditorConfig, IToolbarConfig } from '@wangeditor/editor'

// 引入 antd design的组件
import { Button } from 'antd';

const ArticleAdd = () => {
    const { id } = useParams();
    const [article, setArticle] = useState(null); // 用于存储文章详情的状态
    const [loading,setLoading] = useState(true);

    const [title, setTitle] = useState("");
    const [image, setImage] = useState("");

    const [editor, setEditor] = useState(null)                   // JS 语法
    // 编辑器内容
    const [html, setHtml] = useState('<p> </p>')
    // 工具栏配置
    const toolbarConfig = {
    }                        // JS 语法
    // 编辑器配置
    const editorConfig = {                         // JS 语法
        placeholder: '请输入内容...',
    }

    const [headerBeforeStyle, setHeaderBeforeStyle] = useState({width:'100px'});

    const titleInputChange = (e) => {
        console.log("获取的标题: ",e.target.value);
        setTitle(e.target.value);
    }

    const imageInputChange = (e) => {
        console.log("获取的图片: ",e.target.value);
        setImage(e.target.value);
    }

    // 使用 `id` 从后端获取文章详情
    useEffect(() => {
        // 及时销毁 editor ，重要！
        return () => {
            if (editor == null) return
            editor.destroy()
            setEditor(null)
        }
    }, [editor]);

    const navigate = useNavigate();

    const backClick = () => {
        navigate(`/articleList`);
    }

    const publishClick = () => {
        axios({
            method: 'post',
            url: 'http://localhost:8080/v1/addArticle',
            data: {
                title: title,
                content: html,
                image: image
            }
        }).then(response => {
            console.log('成功响应:', response);
        }).catch(error => {
            console.error('请求错误:', error);
        });
        navigate('/articleList');
    }


    return (
        <>
            <h1>新建文章</h1>
            {/*输入文章标题的输入栏*/}
            <input type="text" className="title-input" placeholder="请输入标题" onChange={titleInputChange}/>

            <input type="text" className="title-input" placeholder="请输入封面图片URL" onChange={imageInputChange}/>
            {/*富文本编辑器*/}
            <p>新建文章</p>
            <Toolbar className="w-e-tool"
                     editor={editor}
                     defaultConfig={toolbarConfig}
                     mode="default"
                     style={{borderBottom: '1px solid #ccc'}}
            />
            <Editor className="w-e-text"
                    defaultConfig={editorConfig}
                    value={html}
                    onCreated={setEditor}
                    onChange={editor => setHtml(editor.getHtml())}
                    mode="default"
                    style={{height: '500px', overflowY: 'hidden'}}
            />

            <Button type="primary" className="delete-button" onClick={backClick}>返回</Button>
            <Button type="primary" className="delete-button" onClick={publishClick}>发布</Button>
        </>
    );
};

export default ArticleAdd;
