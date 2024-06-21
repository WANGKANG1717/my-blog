//文章发布页
import React, {useState} from "react";
import {Input ,Button} from "antd";
import ReactQuill from "react-quill";
const { TextArea } = Input;
function click() {
    //组件不可再次点击
    document.getElementById('submit').disabled = true;
    //提交成功
    let title = document.getElementsByTagName('input')[0].value;
    // let text = document.getElementsByTagName('textarea')[0].value;
    let text = document.getElementsByClassName('ql-editor')[0].innerHTML;
    console.log(title);
    console.log(text);
    //文章内容发给后端
    let xh = new XMLHttpRequest();
    xh.open('POST', 'http://localhost:8080/article/create', true);
    xh.setRequestHeader('Content-Type', 'application/x-www-form-urlencoded');
    xh.send('title=' + title + '&text=' + text);
    //接收返回值
    xh.onreadystatechange = function () {
        if (xh.readyState === 4 && xh.status === 200) {
            //您的文章ID是
            alert('您的文章ID是' + xh.responseText);

        //通过ID把对应的图片发给后端
        let formData = new FormData();
        formData.append('id', xh.responseText);
        alert(xh.responseText);
        formData.append('file', document.getElementsByClassName('img')[0].files[0]);
        let xh2 = new XMLHttpRequest();
        xh2.open('POST', 'http://localhost:8080/article/upload', true);
        xh2.send(formData);
        for(let pair of formData.entries()) {
            console.log(pair[0]+ ', '+ pair[1]);
        }
        xh2.onreadystatechange = function () {
            if (xh2.readyState === 4 && xh2.status === 200) {
                //上传成功
                alert('上传成功');
            }
        };
        }
    };


}
function A() {
    const [value, setValue] = useState("");

    // 剩下参数 delta: DeltaStatic, source: Sources, editor: ReactQuill.UnprivilegedEditor
    const handleChangeValue = (value) => {
        // console.log("富文本的值：", value);
        setValue(value);
    };
    return (
        <div>
            <h2 style={
                {
                    //距离左边20%
                    marginLeft: '15%',
                    //距离上边10%
                    marginTop: '5%'
                }
            }>文章标题</h2>
            <Input  style={

                {//灰色边框
                    border: '1px solid #d9d9d9',
                    borderRadius: '4px',
                    //宽度70%
                    width: '70%',
                    //距离左边15%
                    marginLeft: '15%',
                }
            } placeholder="输入你的文章标题" />
            {/*<h2 style={*/}
            {/*    {*/}
            {/*        //距离左边20%*/}
            {/*        marginLeft: '15%',*/}
            {/*    }*/}
            {/*}>文章内容</h2>*/}
            {/*<TextArea style={*/}
            {/*    {*/}
            {/*        //灰色边框*/}
            {/*        border: '1px solid #d9d9d9',*/}
            {/*        borderRadius: '4px',*/}
            {/*        //宽度70%*/}
            {/*        width: '70%',*/}
            {/*        //距离左边15%*/}
            {/*        marginLeft: '15%',*/}
            {/*    }*/}
            {/*} rows={16} placeholder="文章内容" maxLength={1600} />*/}

            <div className="react-quill-wrap" style={
                {
                    //距离左边20%
                    marginLeft: '15%',
                    //距离上边10px
                    marginTop: '10px',
                    //宽度70%
                    width: '70%',

                }

            }>
                <h2 className="title">文章内容</h2>
                <div className="quill-editor-wrap">
                    <ReactQuill theme="snow" value={value} onChange={handleChangeValue} style={
                        {
                            //高度400px
                            height: '200px',
                            //下面距离
                             marginBottom: '40px'
                        }
                    }/>
                    <div className="editor-area" ></div>
                </div>
            </div>
            <input type={"file"} className={"img"} style={
                {
                    //距离左边20%
                    marginLeft: '15%',
                    //距离上边10px
                    marginTop: '10px'
                }

            }/>
            <br/>

            <Button type="primary" style={
                {
                    //距离左边20%
                    marginLeft: '15%',
                    //距离上边10px
                    marginTop: '30px'
                }
            } id={"submit"} onClick={click}>发布文章</Button>
        </div>
    );
}
export default A;