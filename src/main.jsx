import ReactDOM from 'react-dom/client';
import React from 'react';
import { createBrowserRouter } from 'react-router-dom';
import { Navigate, RouterProvider } from 'react-router-dom';
import Profile from './user/profile';
import System from './system';
import Login from './user/login/login.jsx';
import Register from './user/register/register.jsx';
import FindPassword from './user/findPassword/findPassword.jsx';
// 创建router实例以配置路由关系
const router = createBrowserRouter([
  {
    path: '/',
    element: <Navigate to="/login" replace />
  }, {
    path: 'profile',
    element: <Profile userId='123456' />
  }, {
    path: '/system',
    element: <System />,
    children: [{
      path: 'user',
    }, {
      path: 'settings',
    }, {
      path: 'showArticle',
    },{
      path: 'showArticle/:article',
    }, {
      path: 'allArticles',
    }, {
      path: 'userSuperManage',
    }, {
      path: 'roleManage',
    }, {
      path: 'myArticle',
    }, {
      path: 'launchArticle',
    }, {
      path: 'userManage',
    }]
  }, {
    path: '/register',
    element: <Register />
  }, {
    path: '/login',
    element: <Login />
  }, {
    path: '/findPassword',
    element: <FindPassword />
  },
]);

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <RouterProvider router={router}>
    </RouterProvider>
  </React.StrictMode>,
);
