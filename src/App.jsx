import {useState} from 'react'
import './App.css'
import {useEffect} from 'react'
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

function App() {
    // useState钩子函数:初始渲染时设定count为0 并负责后续的更新
    const [page, setPage] = useState(0)
    const [size] = useState(3)
    const navigate = useNavigate();

    /*
   * 从后端获取article数据
   * */
    const [article_list, setArticle_list] = useState(null);

    /*
    * useEffect钩子函数:在组件挂载后获取数据
    * 后面有个依赖项数组[]，
    * 例如，空数组时，表示只在组件挂载时调用一次
    * 数组为[page]时，表示只在page变化时调用
    * */
    useEffect(() => {
        fetchData();
    }, [page]);

    const fetchData = () => {
        // 发送 GET 请求
        axios({
            method: 'get',
            url: 'http://localhost:8080/v1/articlesOrderByUpdatedTimePaged',
            params: {
                page: page, // 当前页数
                size: size // 每页显示的文章数
            }
        }).then(response => {
            // 请求成功时的处理逻辑
            console.log('当前是第' + page + '页','; 每页显示' + size + '篇文章');
            console.log('分页获取文章列表成功:', response.data);
            setArticle_list(response.data);
        }).catch(error => {
            // 请求失败时的处理逻辑
            console.error('分页获取文章失败:', error);
        });

    }

    //格式化时间
    const formatDate = (dateString) => {
        const date = new Date(dateString);
        const year = date.getFullYear();
        const month = String(date.getMonth() + 1).padStart(2, '0');
        const day = String(date.getDate()).padStart(2, '0');
        const hours = String(date.getHours()).padStart(2, '0');
        const minutes = String(date.getMinutes()).padStart(2, '0');
        const seconds = String(date.getSeconds()).padStart(2, '0');
        return `${year}-${month}-${day} ${hours}:${minutes}:${seconds}`;
    };


    return (<>
        <h3>当前是第{page}页，每页{size}个篇文章</h3>
        {/*article_list是一个json数组，现在需要用卡片的形式列举*/}
        <div className="article_list">
            {article_list && article_list.map((item, index) => {
                return (
                    <div className="article_card" key={index} >
                        <h4 >{item.title}</h4>
                        {/*<p>{item.content}</p>*/}
                        <p>{formatDate(item.updatedTime)}</p>
                    </div>
                )
            })}
        </div>



    </>)







}

export default App