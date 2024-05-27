import React from 'react';
import { Layout, Form, Input, Button } from 'antd';
const { Header, Content } = Layout;
import './Header.css';

const HeaderComponent = () => {
    return (
        <Header className="app-header">
            <h2>创建文章</h2>
        </Header>
    );
};

export default HeaderComponent;
