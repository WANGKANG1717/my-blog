import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import axios from 'axios';
import './App.css'

function Article() {
    const { id } = useParams();
    const [data, setData] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [isScrollView, setScrollView] = useState(false);
    useEffect(() => {
        const handleScroll = () => {
            // 处理滚动事件的逻辑
            if (document.documentElement.scrollTop > 300) {
                setScrollView(true)
            } else {
                setScrollView(false)
            }
        };

        // 添加滚动事件监听器
        document.addEventListener('scroll', handleScroll);

        // 在组件卸载时，移除滚动事件监听器
        return () => {
            document.removeEventListener('scroll', handleScroll);
        };
    }, []);

    useEffect(() => {
        axios.get(`https://d7f399fb-5004-44f0-a8df-91a97d1da325.mock.pstmn.io/api/article/${articleId}`)
            .then(response => {
                console.log(response);
                console.log(response.data.data);
                console.log(response.data.data.content);
                setData(response.data.data);
                setLoading(false);
            })
            .catch(error => {
                setError(error);
                setLoading(false);
            });
    }, [id]);

    if (loading) {
        return <div>Loading...</div>;
    }

    if (error) {
        return <div>Error: {error.message}</div>;
    }
    return (<>
        <header className={isScrollView ? 'shrink' : ''}>
            <h1>{data.title}</h1>
        </header>

        <section className="container">
            <p>{data.content}</p>
        </section>
        
    </>)
}

export default Article;