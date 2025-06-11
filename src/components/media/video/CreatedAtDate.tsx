import React from 'react';

interface CreatedAtDateProps {
  created_at: string;
}

function CreatedAtDate({ created_at }: CreatedAtDateProps) {
  const date = new Date(created_at);
  const formattedDate = `${date.toLocaleDateString()} ${date.toLocaleTimeString()}`;
  return <p className='text-sm text-gray-500'>Created: {formattedDate}</p>;
}

export default CreatedAtDate;
