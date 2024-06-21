import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from "react-router-dom";
import './findPassword.scss';
import CanvasGrid from "../CanvasGrid.jsx";


const FindPassword = () => {
  const [email, setEmail] = useState('');
  const [verificationCode, setVerificationCode] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const navigate = useNavigate();

  const handleSendVerificationCode = () => {
    if (!email) {
      alert('请输入您的邮箱地址。');
      return;
    }
    // 简单的电子邮件验证正则表达式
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
        alert('发送验证码失败:', response.data.errMsg);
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
    axios({
      method: 'PUT',
      url: 'http://localhost:8080/v1/findPassword',
      data: {
        u_password: newPassword,
        u_email: email,
        e_verifcode: verificationCode
      }
    }).then(response => {
      if (response.data.success) {
        console.log('邮箱:', email, '新密码:', newPassword, '验证码:', verificationCode);
        alert('用户' + response.data.data + '密码修改成功');
      } else {
        alert('密码修改失败:', response.data.errMsg);
        console.error(response.data.errMsg);
      }
    }).catch(error => {
      console.error('请求失败:', error);
      alert('请求失败，请稍后再试。');
    });
  };


  return (
    <div className="findPassword">
      <CanvasGrid color="#ccc" stepX={20} stepY={20} /> {/* 添加CanvasGrid组件 */}
      <h2>找回密码</h2>
      <form onSubmit={handleSubmit}>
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
          <label>验证码:</label>
          <input
            type="text"
            value={verificationCode}
            onChange={(e) => setVerificationCode(e.target.value)}
            required
          />
        </div>
        <div>
          <label>新的密码:</label>
          <input
            type="password"
            value={newPassword}
            onChange={(e) => setNewPassword(e.target.value)}
            required
          />
        </div>
        <button type="submit">重置密码</button>
        <div className="login-options">
          <a onClick={() => navigate('/login')}>返回登入</a>
        </div>
      </form>
    </div>
  );
};

export default FindPassword;
