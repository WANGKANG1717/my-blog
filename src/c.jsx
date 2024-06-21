import React, {useEffect, useState} from "react";
import {useParams}  from "react-router-dom";

function B() {
    const { id } = useParams();
    const [title, setTitle] = useState('');
    const [text, setText] = useState('');
    const [img, setImg] = useState('');

    useEffect(() => {
        const fetchData = async () => {
            let xh = new XMLHttpRequest();
            xh.open('POST', 'http://localhost:8080/article/', true);
            xh.setRequestHeader('Content-Type', 'application/x-www-form-urlencoded');
            xh.onreadystatechange = function () {
                if (xh.readyState === 4 && xh.status === 200) {
                    let json = JSON.parse(xh.responseText);
                    setTitle(json.title);
                    setText(json.text);
                    setImg(json.img);
                    console.log(json);
                }
            };
            xh.send('id=' + id);
        };

        fetchData();
    }, [id]);

    console.log(title);
    console.log(text);
    return (
        <div>
            <div style={
                {
                    height: '400px',
                    //文字垂直居中
                    display: 'flex',
                    alignItems: 'center',

                    //字体大小20px
                    fontSize: '50px',
                    //加粗
                    fontWeight: 'bold',
                    //图片
                    backgroundImage: `url(./../public/${id}/${img})`,
                    // backgroundImage: 'url(./../public/29/IMG_202406194302_1920x1200.jpg)',
                    //背景大小
                    backgroundSize: '100% 100%',
                }
            } className={title} >{title} </div>
            <div style={
                {
                    //占中间80%
                    marginLeft: '25%',
                    marginRight: '25%',
                    marginTop: '5%',
                }
            }>
                <div dangerouslySetInnerHTML={{__html: text}}></div>

            </div>
        </div>
    );
}
export default B;