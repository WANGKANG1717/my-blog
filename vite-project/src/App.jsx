import React from 'react';
import {Breadcrumb, Layout, Menu, theme, Input, Button} from 'antd';
const { Header, Content, Footer } = Layout;
const items = new Array(15).fill(null).map((_, index) => ({
    key: index + 1,
    label: `nav ${index + 1}`,
}));
const App = () => {
    const {
        token: { colorBgContainer, borderRadiusLG },
    } = theme.useToken();
    return (
        <Layout>
            <Header
                style={{
                    display: 'flex',
                    alignItems: 'center',
                }}
            >
                <div className="demo-logo" />
                <Menu
                    theme="dark"
                    mode="horizontal"
                    defaultSelectedKeys={['2']}
                    // items={items}
                    style={{
                        flex: 1,
                        minWidth: 0,
                    }}
                />
            </Header>

            <div style={
                //居中，占比80%
                {
                    margin: '0 auto',
                    width: '80%',
                    padding: '20px',
                }
            }>
                <h1 style={{
                    fontSize: '50px',
                }}>创建文章</h1>
                <div>
                    <h2>输入标题</h2>
                    <Input placeholder="文章标题" />
                </div>
                <div>
                    <h2>输入内容</h2>
                    <Input.TextArea rows={10} placeholder="文章内容" />
                </div>
                <Button type="primary" style={
                    {
                        marginTop: '20px',
                    }
                }>发表</Button>
            </div>
            <Footer
                style={{
                    textAlign: 'center',
                }}
            >
                Blog ©{new Date().getFullYear()} Created by huyaoyi
            </Footer>
        </Layout>
    );
};
export default App;