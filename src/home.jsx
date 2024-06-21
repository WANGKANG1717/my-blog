import React, {useState} from 'react'
import { Button } from 'antd';
import ReactQuill from "react-quill";
function to_a() {
    //跳转到上传文章页面
    window.location.href = '/a';
}
function to_b() {

    //跳转到文章列表页面
    window.location.href = '/b';
}


function Home() {

  return (
    <div>
      <h1 style={
          //居中
          {
              textAlign: 'center'
          }
      }>你想要？</h1>
      <Button type="primary" style={
        {
            marginLeft: '40%',
            marginRight: '7%',
        }
      } onClick={to_a}>上传文章</Button>

        <Button type="primary" style={
        {

        }
        } onClick={ to_b}>查看文章</Button>

    </div>
  )
}
export default Home