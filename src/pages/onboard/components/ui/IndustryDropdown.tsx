import React, { useEffect, useState } from 'react';
import PropTypes from 'prop-types';
import { useTheme } from 'next-themes';

interface IndustryDropdownProps {
  industry: string;
  setIndustry: (value: string) => void;
  otherIndustry: string;
  setOtherIndustry: (value: string) => void;
  handleDropdownToggle: (isOpen: boolean) => void;
  dropdownOpen: boolean;
}

const IndustryDropdown: React.FC<IndustryDropdownProps> = ({
  industry,
  setIndustry,
  otherIndustry,
  setOtherIndustry,
  handleDropdownToggle,
  dropdownOpen,
}) => {
  const { resolvedTheme } = useTheme();
  const [localDropdownOpen, setLocalDropdownOpen] = useState(dropdownOpen);

  const toggleDropdown = () => {
    const newState = !localDropdownOpen;
    setLocalDropdownOpen(newState);
    handleDropdownToggle(newState);
  };

  useEffect(() => {
    handleDropdownToggle(localDropdownOpen);
  }, [localDropdownOpen, handleDropdownToggle]);

  return (
    <div className='dropdown'>
      <button
        className={`btn btn-primary w-full mt-4 ${
          resolvedTheme === 'dark'
            ? 'bg-gray-800 text-white'
            : 'bg-white text-black'
        }`}
        onClick={toggleDropdown}
        aria-haspopup='true'
        aria-expanded={localDropdownOpen}
      >
        {localDropdownOpen
          ? 'Close Dropdown'
          : industry || 'Choose your industry'}
      </button>
      {localDropdownOpen && (
        <ul
          className={`dropdown-content z-10 menu p-2 shadow ${
            resolvedTheme === 'dark'
              ? 'bg-gray-800 text-white'
              : 'bg-white text-black'
          } rounded-box w-full`}
        >
          {[
            'Real estate',
            'Restaurant',
            'Hotel',
            'Fashion',
            'Events',
            'Other',
          ].map((item) => (
            <li key={item}>
              <button
                onClick={() => {
                  setIndustry(item);
                  if (item !== 'Other') setLocalDropdownOpen(false);
                }}
                className={`dropdown-item ${
                  industry === item ? 'selected' : ''
                }`}
              >
                {item}
              </button>
              {item === 'Other' && industry === 'Other' && (
                <input
                  onChange={(e) => setOtherIndustry(e.target.value)}
                  className={`w-full p-3 text-lg border-gray-500 ${
                    resolvedTheme === 'dark'
                      ? 'bg-gray-700 text-white'
                      : 'bg-gray-200 text-black'
                  } rounded-md`}
                  type='text'
                  placeholder='Specify industry'
                  value={otherIndustry}
                />
              )}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

IndustryDropdown.propTypes = {
  industry: PropTypes.string.isRequired,
  setIndustry: PropTypes.func.isRequired,
  otherIndustry: PropTypes.string.isRequired,
  setOtherIndustry: PropTypes.func.isRequired,
  handleDropdownToggle: PropTypes.func.isRequired,
  dropdownOpen: PropTypes.bool.isRequired,
};

export default IndustryDropdown;
