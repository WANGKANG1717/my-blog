import React from 'react';
// import { Content } from 'antd';
import { Layout, Form, Input, Button } from 'antd';
const { Header, Content } = Layout;
import ArticleForm from './ArticleForm';
import './Content.css';

const ContentComponent = () => {
    return (
        <Content className="app-content">
            <ArticleForm />
        </Content>
    );
};

export default ContentComponent;
