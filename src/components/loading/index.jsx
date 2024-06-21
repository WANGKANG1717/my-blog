import { LoadingOutlined } from '@ant-design/icons';
import { Spin } from 'antd';

const Loading = ({
  className,
}) => {
  return (
    <Spin
      style={{ display: 'block' }}
      indicator={
        <LoadingOutlined
          spin
          className={className}
        />
      }
    />
  );
};

export default Loading;