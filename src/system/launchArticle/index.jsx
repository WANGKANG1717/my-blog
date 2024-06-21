import React, { useState, useEffect } from 'react';
import { Input, Button } from 'antd';
import axios from 'axios';
import './index.scss';

// 引入 wangEditor 富文本编辑器
import '@wangeditor/editor/dist/css/style.css';
import { Editor, } from '@wangeditor/editor-for-react';
import { Toolbar } from '@wangeditor/editor-for-react';

const LaunchArticle = ({ navToSystemPages }) => {

  const [title, setTitle] = useState("");
  const [image, setImage] = useState("");
  const [editor, setEditor] = useState(null);
  const [html, setHtml] = useState('<p> </p>');

  const userId = sessionStorage.getItem('u_id');
  const password = sessionStorage.getItem('u_password');

  // 工具栏配置
  const toolbarConfig = {};

  // 编辑器配置
  const editorConfig = {
    placeholder: '请输入内容...',
  };

  const handleChangeTitle = e => {
    setTitle(e.target.value);
  };

  const handleChangeImage = e => {
    setImage(e.target.value);
  };

  // 使用 `id` 从后端获取博客详情
  useEffect(() => {
    // 及时销毁 editor ，重要！
    return () => {
      if (editor == null) {
        return;
      }
      editor.destroy();
      setEditor(null);
    };
  }, [editor]);

  const publishClick = () => {
    console.log('title', title);
    console.log('html', html);
    console.log('image', image);
    if (!title || title.length == 0) {
      alert('请填写标题');
      return;
    }
    if ( title.length >= 20) {
      alert('标题字数最大为20');
      return;
    }
    if (!image || image.length == 0) {
      alert('请上传图片');
      return;
    }
    if (!html || html.length == 0 || html == '<p> </p>') {
      alert('请填写内容');
      return;
    }
    axios({
      method: 'post',
      url: 'http://localhost:8080/v1/addArticle',
      data: {
        title: title,
        content: html,
        image: image,
        author_id: userId,
        u_self_id: userId,
        u_self_password: password
      }
    }).then(response => {
      console.log('成功响应:', response);
    }).catch(error => {
      console.error('请求错误:', error);
    });
    navToSystemPages('/system/myArticle');
  };


  return (
    <div className="launch-article">
      <h1>新建博客</h1>
      <div className="input-list">
        <Input
          className="custom-input"
          style={{ width: 200 }}
          showCount
          maxLength={20}
          onChange={handleChangeTitle}
          value={title}
          placeholder='请输入标题'
        />
        <Input
          className="custom-input"
          style={{ width: 200 }}
          onChange={handleChangeImage}
          value={image}
          placeholder='请输入图片'
        />
      </div>
      <Toolbar className="w-e-tool"
        editor={editor}
        defaultConfig={toolbarConfig}
        mode="default"
        style={{ borderBottom: '1px solid #ccc' }}
      />
      <Editor className="w-e-text"
        defaultConfig={editorConfig}
        value={html}
        onCreated={setEditor}
        onChange={editor => setHtml(editor.getHtml())}
        mode="default"
        style={{ height: '500px', overflowY: 'hidden' }}
      />
      <div className="button-list">
        <Button type="primary" className="delete-button" onClick={() => navToSystemPages('/system/myArticle')}>返回</Button>
        <Button type="primary" className="delete-button" onClick={publishClick}>发布</Button>
      </div>
    </div>
  );
};

export default LaunchArticle;
