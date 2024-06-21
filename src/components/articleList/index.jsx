import ArticleCard from './articleCard';
import './index.scss';

const ArticleList = ({
  articleList,
  showDetail
}) => {
  return (
    <div className='article-list'>
      {
        articleList.map(item => {
          return (
            <div key={item.id}>
              <ArticleCard article={item} showDetail={showDetail} />
            </div>
          );
        })
      }
    </div>
  );
};

export default ArticleList;