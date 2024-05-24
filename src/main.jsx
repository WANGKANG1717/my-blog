import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import ArticleDetail from "./article/ArticleDetail.jsx";
import ArticleAdd from "./article/ArticleAdd.jsx";
import Test from "./Test.jsx";

import './index.css'

import {createBrowserRouter, Navigate, RouterProvider} from 'react-router-dom';

//首先需要创建router实例以配置路由关系
const router=createBrowserRouter([
        {
            path: '/',
            element: <Navigate to="/articleList" replace />
        },
        {
            path: '/articleList',
            element: <App />
        },
        {
            path: '/test',
            element: <Test />
        },
        {
            path: '/articleDetail/:id',
            element: <ArticleDetail />
        },
        {
            path: '/articleAdd',
            element: <ArticleAdd />
        },
        {
            path: '/home',
            element: <div>home</div>,
            children: [
                {
                    path: '/home_1',//该子路由完整为：/home/home_1
                    element: <div>home_1</div>
                },
                {
                    path: '/home_2',
                    element: <div>home_2</div>
                }
            ]
        },
    ]
)






ReactDOM.createRoot(document.getElementById('root')).render(
    <React.StrictMode>
        {/*  路由绑定*/}
        <RouterProvider router={router}>
        </RouterProvider>
    </React.StrictMode>,
)
