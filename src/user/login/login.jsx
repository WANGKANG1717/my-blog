import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import CanvasGrid from '../CanvasGrid.jsx'; // 引入CanvasGrid组件
import './login.scss';

const Login = () => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  const handleSubmit = (event) => {
    console.log('测试进入1');
    event.preventDefault();
    console.log('测试进入2');
    axios({
      method: 'GET',
      url: 'http://localhost:8080/v1/login',
      params: {
        u_name: username,
        u_password: password
      }
    }).then(response => {
      console.log('成功响应:', response);
      const {success, errMsg, data, code} = response.data;
      if (success) {
        sessionStorage.setItem('u_id', data.u_id);
        sessionStorage.setItem('u_name', username);
        sessionStorage.setItem('role', data.role);
        sessionStorage.setItem('u_password', password);
        navigate('/system');
      } else {
        if(code === 4) {
          alert('用户被封禁');
        }else{
          alert('密码或用户名错误');
          console.error(errMsg);
        }
      }
    }).catch(error => {
      console.error('服务器错误:', error);
    });
  };

  return (
      <div className="login-container">
        <CanvasGrid color="#ccc" stepX={20} stepY={20} /> {/* 添加CanvasGrid组件 */}
        <form onSubmit={handleSubmit}>
          <h2 className="title">博客系统</h2>
          <div>
            <label>用户名:</label>
            <input
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                required
            />
          </div>
          <div>
            <label>密码:</label>
            <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
            />
          </div>
          <div className="login-options">
            <a onClick={() => navigate('/register')}>注册</a>
            <a onClick={() => navigate('/findPassword')}>忘记密码?</a>
          </div>
          <button type="submit">➡️登入</button>
        </form>
      </div>
  );
};

export default Login;
