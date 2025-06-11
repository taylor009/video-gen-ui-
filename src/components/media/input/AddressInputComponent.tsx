import React, { useState, useEffect } from 'react';
import Radar from 'radar-sdk-js';

interface TooltipProps {
  message: string;
}

const Tooltip: React.FC<TooltipProps> = ({ message }) => (
  <div className='absolute bg-lightgray p-2 rounded-lg top-[-35px] right-0'>
    {message}
  </div>
);

interface AddressInputProps {
  onAddressExtracted: (address: string) => void;
  onUrlInput: (url: string) => void;
}

const AddressInputComponent: React.FC<AddressInputProps> = ({
  onAddressExtracted,
  onUrlInput,
}) => {
  const [url, setUrl] = useState('');
  const [addresses, setAddresses] = useState<string[]>([]);
  const [selectedAddress, setSelectedAddress] = useState<string | null>(null);
  const [showTooltip, setShowTooltip] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    Radar.initialize(process.env.NEXT_PUBLIC_RADAR_API_KEY || '');
  }, []);

  const handleUrlChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const newUrl = e.target.value;
    setUrl(newUrl);
    onUrlInput(newUrl);
    try {
      const result = await Radar.autocomplete({ query: newUrl });
      const formattedAddresses = result.addresses
        .filter((address) => address.formattedAddress)
        .map((address) => address.formattedAddress as string);
      setAddresses(formattedAddresses);
      setError(null);
    } catch (err) {
      console.error('Error fetching addresses:', err);
      setError('Error fetching addresses. Please try again.');
    }
  };

  const handleAddressSelect = (address: string) => {
    setSelectedAddress(address);
    onAddressExtracted(address);
  };

  return (
    <div className='flex flex-col w-full relative'>
      <div className='relative'>
        <input
          value={url}
          onChange={handleUrlChange}
          onFocus={() => setShowTooltip(true)}
          onBlur={() => setShowTooltip(false)}
          className='mt-4 py-4 px-6 border border-gray-300 rounded-md shadow-sm text-sm font-semibold text-gray-800 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-500 dark:focus:ring-gray-300 w-full'
          placeholder='Enter listing URL'
        />
        {showTooltip && (
          <div className='absolute top-full mt-8 left-0 right-0'>
            <Tooltip message='Paste a listing URL.' />
          </div>
        )}
      </div>
      {error && (
        <div className='text-sm text-red-600 dark:text-red-400 mt-2'>
          {error}
        </div>
      )}
      {addresses.length > 0 && (
        <ul className='mt-2 border-2 border-t-0 border-[#636FDD]'>
          {addresses.map((address) => (
            <li
              key={address}
              onClick={() => handleAddressSelect(address)}
              className='p-2 hover:bg-gray-100 dark:hover:bg-gray-600 cursor-pointer'
            >
              {address}
            </li>
          ))}
        </ul>
      )}
      {selectedAddress && (
        <div className='mt-4 text-center text-sm font-medium'>
          Selected Address:{' '}
          <span className='text-[#636FDD]'>{selectedAddress}</span>
        </div>
      )}
    </div>
  );
};

export default AddressInputComponent;
