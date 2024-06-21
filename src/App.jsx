import React, {useState} from 'react';
import { Layout, Form, Input, Button } from 'antd';
import axios from 'axios';
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import Article from './Article';
import AddBlog from './AddBlog';


const { Header, Content } = Layout;

const App = () => {

    return (
        <div>
            <Router>
                <div>
                    <Routes>
                        <Route path="/" element={<AddBlog />} />
                        <Route path="/article/:articleId" element={<Article />} />
                    </Routes>
                </div>
            </Router>
        </div>
    );
};

export default App;
