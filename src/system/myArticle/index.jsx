import { useEffect, useState } from "react";
import { Pagination } from 'antd';
import ArticleList from '../../components/articleList';
import Loading from '../../components/loading';
import axios from 'axios';
import './index.scss';


const MyArticle = ({ navToSystemPages }) => {
  const [articleList, setArticleList] = useState([]);
  const [totalPages, setTotalPages] = useState(1);
  const [currentPage, setCurrentPage] = useState(1);
  const [isLoading, setIsLoading] = useState(true);

  const userId = sessionStorage.getItem('u_id');
  const password = sessionStorage.getItem('u_password');

  const handleChangePage = (page) => {
    console.log(page);
    setCurrentPage(page);
  };


  const showDetail = (params) => {
    navToSystemPages('/system/showArticle', params);
  };


  useEffect(() => {
    if (password && userId) {
      axios({
        method: 'get',
        url: 'http://localhost:8080/v1/myArticlesOrderdPaged',
        params: {
          page: currentPage - 1,
          size: 10,
          u_id: userId,
          u_password: password
        }
      }).then(response => {
        console.log('成功响应:', response);
        setArticleList(response.data.data.articles);
        setTotalPages(response.data.data.totalPages);
      }).catch(error => {
        console.error('请求错误:', error);
        alert('请求错误');
      }).then(() => {
        setIsLoading(false);
      });
    }
  }, [currentPage, password, userId]);

  if (isLoading) {
    return (
      <Loading />
    );
  }

  return (
    <div className="my-article">
      <h1>我的博客</h1>
      {
        articleList && articleList.length > 0 ?
          <div>
            <ArticleList articleList={articleList} showDetail={showDetail} />
          </div>
          :
          <div>您还未发表过任何博客</div>
      }
      {
        totalPages > 1
        && <div>
          <Pagination current={currentPage} onChange={handleChangePage} pageSize={10} />
        </div>
      }
    </div>
  );
};

export default MyArticle;