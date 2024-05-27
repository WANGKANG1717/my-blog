import React from 'react';
import Header from './Header';
import Content from './Content';
import { Layout, Form, Input, Button } from 'antd';
// const { Header, Content } = Layout;
import './App.css';

const App = () => {
    return (
        <Layout className="app-container">
            <Header />
            <Content />
        </Layout>
    );
};

export default App;
