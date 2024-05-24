import  { useState, useEffect } from 'react';
import {useNavigate, useParams} from 'react-router-dom';
import axios from 'axios';
import jsonData from "./ArticleDetail.json";
import './ArticleDetail.css';

// 引入 wangEditor 富文本编辑器
import '@wangeditor/editor/dist/css/style.css' // 引入 css
import { Editor,  } from '@wangeditor/editor-for-react'
// import {  Toolbar } from '@wangeditor/editor-for-react'
// import { IDomEditor, IEditorConfig, IToolbarConfig } from '@wangeditor/editor'


const ArticleDetail = () => {
    const { id } = useParams();
    const [article, setArticle] = useState(null); // 用于存储文章详情的状态
    const [loading,setLoading] = useState(true);

    const [editor, setEditor] = useState(null)                   // JS 语法
    // 编辑器内容
    const [html, setHtml] = useState('<p> </p>')
    // 工具栏配置
    // const toolbarConfig = { }                        // JS 语法
    // 编辑器配置
    const editorConfig = {                         // JS 语法
        placeholder: '请输入内容...',
        readOnly: true //设置富文本编辑器为只读模式
    }

    // const [showHeader, setShowHeader] = useState(true); // 控制头部显示状态

    const [isScrollView, setScrollView] = useState(false);


    const [headerBeforeStyle, setHeaderBeforeStyle] = useState({width:'100px'});



    // 使用 `id` 从后端获取文章详情
    useEffect(() => {

        fetchData();

        const handleScroll = () => {
            // 处理滚动事件的逻辑
            if (document.documentElement.scrollTop > 300) {
                setScrollView(true)
            } else {
                setScrollView(false)
            }
        };

        // 添加滚动事件监听器
        document.addEventListener('scroll', handleScroll);

        // 及时销毁 editor ，重要！
        return () => {
            document.removeEventListener('scroll', handleScroll);

            if (editor == null) return
            editor.destroy()
            setEditor(null)
        }

    }, [editor]);

    // const [backgroundImageUrl, setBackgroundImageUrl] = useState(jsonData.default_img);

    useEffect(() => {
        if (article) {
            // setBackgroundImageUrl(article.image || jsonData.default_img);
            setHeaderBeforeStyle({
                content: '""',
                width: '100%',
                height: '200%',
                position: 'absolute',
                top: 0,
                left: 0,
                backgroundSize: '100%',
                background: `#1B2030 url(${article.image || jsonData.default_img}) no-repeat fixed 50% 0`,
                animation: 'grow 360s linear 10ms infinite',
                transition: 'all 0.4s ease-in-out',
            }) ;

        }
    }, [article]);

    const fetchData = () => {
        axios({
            method: 'get',
            url: 'http://localhost:8080/v1/searchArticlesById',
            params: {
                id: id
            }
        }).then(response => {
            console.log("根据id获取文章成功");
            console.log("该文章详情: ", response.data); // 打印响应数据
            setArticle(response.data); // 更新文章详情的状态
            setHtml(response.data.content)

            setLoading(false);

        }).catch(error => {
            console.log("根据id获取文章失败");
            console.error('Axios获取失败的具体错误原因: ', error);
        });
    };

    const navigate = useNavigate();

    const deleteClick =  () => {
        /*
        * 路由跳转到文章列表页
        * */
        navigate(`/articleList`);

        axios({
            method: 'delete',
            url: 'http://localhost:8080/v1/deleteArticle',
            data: {
                id: id
            }
        }).then(response => {
            console.log('成功删除:', response);
        }).catch(error => {
            console.error('删除出错:', error);
        });

    };


    const backClick = () => {
        navigate(`/articleList`);
    }

    const formatDate = (dateString) => {
        const date = new Date(dateString);
        const year = date.getFullYear();
        const month = String(date.getMonth() + 1).padStart(2, '0');
        const day = String(date.getDate()).padStart(2, '0');
        const hours = String(date.getHours()).padStart(2, '0');
        const minutes = String(date.getMinutes()).padStart(2, '0');
        const seconds = String(date.getSeconds()).padStart(2, '0');
        return `${year}-${month}-${day} ${hours}:${minutes}:${seconds}`;
    };



    // 加载中
    if (!article) {
        return <div>Loading...</div>;
    }
    return (
        <>

            {/*{showHeader && (*/}
            {/*    <header className="blog-header">*/}
            {/*        /!*一个图片，如果有则渲染，没有则跳过*!/*/}
            {/*        {article.image ? (*/}
            {/*                <div className="article-cover">*/}
            {/*                    <img className="article-cover" src={article.image}/>*/}
            {/*                </div>*/}
            {/*            ) :*/}
            {/*            (*/}
            {/*                // 默认图片*/}
            {/*                <div className="article-cover">*/}
            {/*                    <img className="article-cover"*/}
            {/*                         src={jsonData.default_img}/>*/}
            {/*                </div>*/}
            {/*            )*/}
            {/*        }*/}
            {/*        <h2 className="article-title">{article.title}</h2>*/}
            {/*        <div className="article-date">*/}
            {/*            <p className="article-createdate">创建时间: {formatDate(article.createdTime)}</p>*/}
            {/*            <p className="article-updatedate">更新时间: {formatDate(article.updatedTime)}</p>*/}
            {/*        </div>*/}
            {/*    </header>*/}
            {/*)}*/}

            <header className={isScrollView ? 'shrink' : ''}>
                <div style={headerBeforeStyle}></div>
                <h1>{article.title}</h1>
                <p className="article-createdate">创建时间: {formatDate(article.createdTime)}</p>
                <p className="article-updatedate">更新时间: {formatDate(article.updatedTime)}</p>
            </header>

            <Editor className="w-e-text"
                defaultConfig={editorConfig}
                value={html}
                onCreated={setEditor}
                onChange={editor => setHtml(editor.getHtml())}
                mode="default"
                style={{height: '1000px', overflowY: 'hidden'}}
            />

            <button className="delete-button" onClick={backClick}>返回</button>
            <button className="delete-button" onClick={deleteClick}>删除</button>
        </>
    );
};

export default ArticleDetail;
