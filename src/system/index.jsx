import { useState, useEffect } from 'react';
import { Layout, Menu, Avatar, Dropdown, Modal } from 'antd';
import { SettingOutlined, FileTextOutlined } from '@ant-design/icons';
import { useNavigate } from 'react-router-dom';
import LaunchArticle from './launchArticle';
import MyArticle from './myArticle';
import AllAriticles from "./allAriticles";
import ShowArticle from "./showArticle";
import UserManage from './manage/userManage/userManage.jsx';
import UserSuperManage from './manage/userSuperManage/userSuperManage.jsx';
import RoleManage from './manage/roleManage/roleManage.jsx';
import axios from 'axios';
import './index.scss';

const { Header, Sider, Content } = Layout;
const { SubMenu } = Menu;

const System = () => {
  const navigate = useNavigate();
  const isAdministrator = sessionStorage.getItem('role') ?
    sessionStorage.getItem('role').indexOf(2) >= 0 || sessionStorage.getItem('role').indexOf(3) >= 0
    : false;
  const isUser = sessionStorage.getItem('role') ? sessionStorage.getItem('role').indexOf(1) >= 0 : false;
  const [selectedKeys, setSelectedKeys] = useState(['/system/user']);
  const [params, setParams] = useState(null);
  const [avatar, setAvatar] = useState('https://cube.elemecdn.com/0/88/03b0d39583f48206768a7534e55bcpng.png');

  const userId = sessionStorage.getItem('u_id');
  const password = sessionStorage.getItem('u_password');
  const userName = sessionStorage.getItem('u_name');

  useEffect(() => {
    if (!sessionStorage.getItem('u_id') || !sessionStorage.getItem('u_name')
      || !sessionStorage.getItem('role') || !sessionStorage.getItem('u_password')) {
      navigate('/login');
    }
  }, [navigate]);

  useEffect(() => {
    if (password && userId) {
      axios({
        method: 'get',
        url: 'http://localhost:8080/v1/getAvatarById',
        params: {
          id: userId,
          password: password
        }
      }).then(response => {
        console.log('成功响应:', response);
        if (response.data.data && response.data.data.length > 0) {
          setAvatar(response.data.data);
        }
      }).catch(error => {
        console.error('请求错误:', error);
        alert('请求错误');
      });
    }
  }, [password, userId]);

  const handleMenuClick = ({ key }) => {
    setSelectedKeys([key]);
    navigate(key);
  };

  const navToSystemPages = (page, ...params) => {
    const pageList = ['/system', '/system/allArticles', '/system/myArticle', '/system/launchArticle', '/system/showArticle'];
    if (pageList.indexOf(page) == -1) {
      return;
    }
    if (selectedKeys == page) {
      return;
    }
    if (params.length == 1) {
      let newPage = page + '?';
      const paramsKeys = Object.keys(params[0]);
      const paramsValues = Object.values(params[0]);
      console.log(paramsKeys);
      console.log(paramsValues);
      for (let i = 0; i < paramsKeys.length; i++) {
        newPage = newPage + paramsKeys[i] + '=' + paramsValues[i];
        if (i != paramsKeys.length - 1) {
          newPage = newPage + '&';
        }
      }
      setParams(paramsValues[0]);
      navigate(newPage);
      setSelectedKeys([page]);
    } else {
      navigate(page);
      setSelectedKeys([page]);
    }
  };

  const navToLogin = () => {
    navigate('/login');
  };

  const handleLogout = () => {
    Modal.confirm({
      title: '提示',
      content: '确定退出登录吗?',
      onOk: () => {
        localStorage.clear();
        sessionStorage.clear();
        navigate('/login');
      },
    });
  };

  // const handleNavToProfile = () => {
  //   navigate('/profile');
  // };

  const menu = (
    <Menu>
      {/*<Menu.Item onClick={handleNavToProfile}>*/}
      {/*  个人信息*/}
      {/*</Menu.Item>*/}
      <Menu.Item onClick={handleLogout}>
        退出登录
      </Menu.Item>
    </Menu>
  );

  return (
    <Layout className="vertical-layout">
      <Sider className="sider-bar" width={256}>
        <div className="logo-box">
          {/*<Avatar className="logo-image" src={logo} />*/}
          <h4 className="app-name">博客系统</h4>
        </div>
        {
          isAdministrator
          && <Menu mode="inline" selectedKeys={selectedKeys} onClick={handleMenuClick}>
            <SubMenu key="/system" icon={<SettingOutlined />} title="系统管理">
              <Menu.Item key="/system/userManage">用户管理</Menu.Item>
              <Menu.Item key="/system/userSuperManage">用户管理(超管)</Menu.Item>
              <Menu.Item key="/system/roleManage">角色管理</Menu.Item>
            </SubMenu>
          </Menu>
        }
        {
          isUser
          && <Menu mode="inline" selectedKeys={selectedKeys} onClick={handleMenuClick}>
            <SubMenu key="/system" icon={<FileTextOutlined />} title="博客管理">
              <Menu.Item key="/system/myArticle">我的博客</Menu.Item>
              <Menu.Item key="/system/allArticles">博客大厅</Menu.Item>
              <Menu.Item key="/system/launchArticle">发布博客</Menu.Item>
            </SubMenu>
          </Menu>
        }
      </Sider>
      <Layout>
        <Header className="header">
          <Dropdown overlay={menu}>
            <Avatar src={avatar} />
          </Dropdown>          
          <div className="user-name">{userName}</div>
        </Header>
        <Content className="content">
          <SystemContent selectedKeys={selectedKeys} navToSystemPages={navToSystemPages} navToLogin={navToLogin} params={params} />
        </Content>
      </Layout>
    </Layout>
  );
};

const SystemContent = ({
  selectedKeys,
  navToSystemPages,
  navToLogin,
  params
}) => {
  switch (selectedKeys[0]) {
    case '/system/userManage':
      return <UserManage />;
    case '/system/userSuperManage':
      return <UserSuperManage />;
    case '/system/roleManage':
      return <RoleManage />;
    case '/system/showArticle':
      return params ? <ShowArticle article={params} navBack={() => navToSystemPages('/system/myArticle')} /> : <ShowArticle navBack={() => navToSystemPages('/system/myArticle')} />;
    case '/system/allArticles':
      return <AllAriticles navToSystemPages={navToSystemPages} navToLogin={navToLogin} />;
    case '/system/myArticle':
      return <MyArticle navToSystemPages={navToSystemPages} navToLogin={navToLogin} />;
    case '/system/launchArticle':
      return <LaunchArticle navToSystemPages={navToSystemPages} navToLogin={navToLogin} />;
    default:
      return <h1>请在左侧菜单栏选择功能</h1>;
  }
};

export default System;