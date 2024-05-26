import React from 'react';
import { Layout, Form, Input, Button } from 'antd';

const { Header, Content } = Layout;

const BlogCreate = () => {
    return (
        <Layout style={{ minHeight: '100vh', width: '100vw' }}>
            <Header style={{ background: '#001529', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '0 24px' }}>
                <h2 style={{ color: '#fff', margin: 0 }}>创建文章</h2>
            </Header>
            <Content style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', width: '100%', padding: '24px' }}>
                <div style={{ width: '100%', maxWidth: '1000px', padding: '24px', background: '#fff', borderRadius: '8px', boxShadow: '0 0 10px rgba(0,0,0,0.1)' }}>
                    <Form
                        labelCol={{ span: 4 }}
                        wrapperCol={{ span: 20 }}
                        layout="horizontal"
                    >
                        <Form.Item label="文章标题" required>
                            <Input placeholder="请输入文章标题" />
                        </Form.Item>
                        <Form.Item label="文章内容" required>
                            <Input.TextArea rows={10} placeholder="请输入文章内容" />
                        </Form.Item>
                        <Form.Item wrapperCol={{ span: 24, style: { textAlign: 'center' } }}>
                            <Button type="primary">提交</Button>
                        </Form.Item>
                    </Form>
                </div>
            </Content>
        </Layout>
    );
};

export default BlogCreate;
