import { useEffect } from 'react';
import './index.scss';

const Profile = ({
  userId,
}) => {

  useEffect(() => {
    console.log('userId', userId);
  }, [userId]);

  return (
    <div className="profile">
      用户个人信息
    </div>
  );
};

export default Profile;
