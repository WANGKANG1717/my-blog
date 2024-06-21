import React from "react";
import { Button } from 'antd';
function To_c() {
    //获取输入框的值
    var id = document.getElementsByTagName('input')[0].value;
    //打开页面
    window.open('http://localhost:5173/c/' + id );
}
function B() {
  return (
    <div>
        <div style={
            {

                marginTop: '5%',
                fontSize: '20px',
            }
        }>请输入文章ID</div>
        <input type="text" />
        <Button style={
            {
                marginLeft: '10px'
            }
        } type="primary" onClick={To_c}>查询</Button>
    </div>
  );
}
export default B;