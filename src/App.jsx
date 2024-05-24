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







}

export default App