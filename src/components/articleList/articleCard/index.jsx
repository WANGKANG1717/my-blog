import { Card } from 'antd';
import './index.scss';

const ArticleCard = ({
  article,
  showDetail
}) => {

  const cardTitle = title => {
    return (
      <div className='card-title'>
        <p>标题</p>
        <p>{title}</p>
      </div>
    );
  };

  const cardStyles = {
    header: {
      backgroundColor: '#fafafab5'
    },
  };

  const handleShowDetail = () => {
    showDetail({ article: JSON.stringify(article) });
  };

  return (
    <div className="article-card">
      <Card styles={cardStyles} title={cardTitle(article.title)} extra={<a onClick={handleShowDetail}>查看详情</a>} >
        <div className="author">
          <p>作者</p>
          <p>{article.author_name}</p>
          <img className="avatar" src={article.author_avatar ?? 'https://cube.elemecdn.com/0/88/03b0d39583f48206768a7534e55bcpng.png'} />
        </div>
      </Card>
    </div>
  );
};

export default ArticleCard;
