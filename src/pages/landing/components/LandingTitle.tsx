import React from 'react';
import PropTypes from 'prop-types';

interface TitleProps {
  text: string;
}

const Title: React.FC<TitleProps> = ({ text }) => {
  const [part1, part2] = text
    ? text.split(',')
    : ['Default part1', 'Default part2'];
  return (
    <div className='text-center mt-10'>
      <div className='text-6xl font-semibold text-[var(--foreground-color)] pb-4'>
        editora.ai
      </div>
      <h1 className='text-2xl font-semibold text-[var(--foreground-color)]'>
        {part1},<br />
        {part2}
      </h1>
    </div>
  );
};

Title.propTypes = {
  text: PropTypes.string.isRequired,
};

export default Title;
