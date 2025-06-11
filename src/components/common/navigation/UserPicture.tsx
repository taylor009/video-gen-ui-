import React from 'react';

const UserPicture = ({ user }: { user: { picture?: string | null } }) => {
  return user?.picture ? (
    <img
      src={user.picture}
      alt='User Picture'
      width={40}
      height={40}
      className='rounded-full'
    />
  ) : (
    <div className='placeholder-circle' />
  );
};

export default UserPicture;
