import React, { useState } from 'react';
import './register.scss';
import axios from 'axios';
import { useNavigate } from "react-router-dom";
import CanvasGrid from "../CanvasGrid.jsx";

const Register = () => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [email, setEmail] = useState('');
  const [verificationCode, setVerificationCode] = useState('');
  const navigate = useNavigate();

  const handleSendVerificationCode = () => {
    if (!email) {
      alert('请输入您的邮箱地址。');
      return;
    }
    // Simple email validation regex
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      alert('请输入有效的电子邮件地址。');
      return;
    }
    axios({
      method: 'POST',
      url: 'http://localhost:8080/v1/addEmail',
      data: {
        e_email: email
      }
    }).then(response => {
      if (response.data.success) {
        console.log('发送验证码到:', email);
        alert('验证码已发送到 ' + email);
      } else {
        alert('发送验证码失败');
        console.error(response.data.errMsg);
      }
    })
      .catch(error => {
        console.error('请求失败:', error);
        alert('请求失败，请稍后再试。');
      });
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    if (password !== confirmPassword) {
      alert('密码不一致');
      return;
    }
    axios({
      method: 'POST',
      url: 'http://localhost:8080/v1/register',
      data: {
        u_email: email,
        u_name: username,
        u_password: password,
        verify_code: verificationCode
      }
    }).then(response => {
      console.log('成功响应:', response);
      const { success, errMsg } = response.data;
      if (success) {
        alert('注册成功');
      } else {
        console.error(errMsg);
      }
    }).catch(error => {
      console.error('服务器错误:', error);
    });
  };

  return (
    <div className="register">
      <CanvasGrid color="#ccc" stepX={20} stepY={20} /> {/* 添加CanvasGrid组件 */}
      <h2>注册</h2>
      <form onSubmit={handleSubmit}>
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
          <label>邮箱:</label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          <button type="button" onClick={handleSendVerificationCode}>
            发送验证码
          </button>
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
        <div>
          <label>确认密码:</label>
          <input
            type="password"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            required
          />
        </div>
        <div>
          <label>验证码:</label>
          <input
            type="text"
            value={verificationCode}
            onChange={(e) => setVerificationCode(e.target.value)}
            required
          />
        </div>
        <button type="submit">😊注册</button>
        <div className="login-options">
          <a onClick={() => navigate('/login')}>返回登入</a>
        </div>
      </form>
    </div>
  );
};

export default Register;
