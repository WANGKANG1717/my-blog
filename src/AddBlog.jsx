import React, { useState } from 'react';
import { Layout, Form, Input, Button } from 'antd';
import axios from 'axios';


const { Header, Content } = Layout;

const AddBlog = () => {
    const [title, setTitle] = useState('');
    const [content, setContent] = useState('');

    const handleSubmit = async () => {
        try {
            await axios.post('https://d7f399fb-5004-44f0-a8df-91a97d1da325.mock.pstmn.io/api/add_article', {
                "title": title,
                "content": content
            });
            // 提交成功后可以清空表单或执行其他操作
            setTitle('');
            setContent('');
        } catch (error) {
            console.error('Error submitting article:', error);
        }
    };

    return (
        <div>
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
                                <Input
                                    placeholder="文章标题"
                                    value={title}
                                    onChange={(e) => setTitle(e.target.value)}
                                />
                            </Form.Item>
                            <Form.Item label="文章内容" required>
                                <Input.TextArea
                                    rows={10}
                                    placeholder="文章内容"
                                    value={content}
                                    onChange={(e) => setContent(e.target.value)}
                                />
                            </Form.Item>
                            <Form.Item wrapperCol={{ span: 24, style: { textAlign: 'center' } }}>
                                <Button type="primary" onClick={handleSubmit}>
                                    提交
                                </Button>
                            </Form.Item>

                        </Form>
                    </div>
                </Content>
            </Layout>
        </div>
    );
};

export default AddBlog;
