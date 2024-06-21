import { Button } from 'antd';
import './index.scss';

const ShowArticle = ({
  article: articleObj,
  navBack
}) => {

  const article = JSON.parse(articleObj);

  const headerBg = {
    content: '',
    width: '100%',
    height: '160px',
    position: 'absolute',
    top: 0,
    left: 0,
    backgroundSize: '100%',
    background: `#1B2030 url(${article.image || "https://images.unsplash.com/photo-1571993142257-eae0b44cf0f1?ixlib=rb-1.2.1&q=85&fm=jpg&crop=entropy&cs=srgb&ixid=eyJhcHBfaWQiOjE0NTg5fQ"}) no-repeat fixed 50% 0`,
  };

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

  const createMarkup = content => {
    return { __html: content };
  };

  return (
    <div className="show-article">
      <div className="show-article-header">
        <div className="header-info">
          <div className="title">{article.title}</div>
          <div className="article-createdate">创建时间: {formatDate(article.createdTime)}</div>
          <div className="article-updatedate">更新时间: {formatDate(article.updatedTime)}</div>
        </div>
        <div className="header-bg" style={headerBg} />
      </div>
      <div className="content">
        <div className="author">作者：{article.author_name}</div>
        <div dangerouslySetInnerHTML={createMarkup(article.content)} />
      </div>
      <Button type="primary" className="back-btn" onClick={navBack}>返回</Button>
      {/* <button className="delete-button" onClick={deleteClick}>删除</button> */}
    </div>
  );
};

export default ShowArticle;