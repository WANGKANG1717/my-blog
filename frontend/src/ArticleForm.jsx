import React, { useState } from 'react';
import { Form, Input, Button } from 'antd';
import './ArticleForm.css';


const ArticleFormComponent = () => {
    const [form] = Form.useForm();

    const handleSubmit = () => {
        form.validateFields().then((values) => {
            // 提交表单到localhost:8080/article
            fetch('http://localhost:8080/article', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',

                },
                body: JSON.stringify(values),
                // values
            })
                .then(response => response.json())
                .then(data => {
                    console.log('Success:', data);
                })
                .catch((error) => {
                    console.error('Error:', error);
                });
        }).catch((info) => {
            console.log('验证失败:', info);
        });
    };

    return (
        <div className="article-form-container">
            <Form form={form} labelCol={{ span: 4 }} wrapperCol={{ span: 20 }} layout="horizontal" onFinish={handleSubmit}>
                <Form.Item label="文章标题" name="title" rules={[{ required: true, message: '请输入文章标题' }]}>
                    <Input placeholder="请输入文章标题" />
                </Form.Item>
                <Form.Item label="文章内容" name="content" rules={[{ required: true, message: '请输入文章内容' }]}>
                    <Input.TextArea rows={10} placeholder="请输入文章内容" />
                </Form.Item>
                <Form.Item wrapperCol={{ span: 24 }} className="article-form-button-container">
                    <Button type="primary" htmlType="submit">提交</Button>
                </Form.Item>
            </Form>
        </div>
    );
};

export default ArticleFormComponent;
