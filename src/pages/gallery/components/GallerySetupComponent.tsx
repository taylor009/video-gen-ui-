import React, { useState, useEffect } from 'react';
import ReactLoading from 'react-loading';
import Radar from 'radar-sdk-js';

interface GalleryVideoSetupComponentProps {
  onVideoSetupComplete: (
    selectedAddress?: string,
    selectedUrl?: string,
  ) => void;
  isLoading: boolean;
  error: string | null;
}

const GalleryVideoSetupComponent: React.FC<GalleryVideoSetupComponentProps> = ({
  onVideoSetupComplete,
  isLoading,
  error,
}) => {
  const [selectedAddress, setSelectedAddress] = useState<string | null>(null);
  const [selectedUrl, setSelectedUrl] = useState<string | null>(null);
  const [url, setUrl] = useState('');
  const [addresses, setAddresses] = useState<string[]>([]);
  const [showTooltip, setShowTooltip] = useState(false);
  const [addressError, setAddressError] = useState<string | null>(null);

  useEffect(() => {
    Radar.initialize(process.env.NEXT_PUBLIC_RADAR_API_KEY || '');
  }, []);

  const addressMapping: { [key: string]: string } = {
    ave: 'Avenue',
    blvd: 'Boulevard',
    dr: 'Drive',
    st: 'Street',
    rd: 'Road',
    ln: 'Lane',
    ct: 'Court',
    ter: 'Terrace',
    pl: 'Place',
  };

  const extractStreetFromAddress = (address: string) => {
    const parts = address.split(',');
    if (parts.length > 0) {
      const street = parts[0].trim();
      const words = street.split(' ');
      const lastWord = words[words.length - 1].toLowerCase();

      if (addressMapping[lastWord]) {
        words[words.length - 1] = addressMapping[lastWord];
      }

      return words.join(' ');
    }
    return address;
  };

  const handleAddressExtracted = (address: string) => {
    const street = extractStreetFromAddress(address);
    setSelectedAddress(street);
  };

  const handleUrlInput = (url: string) => {
    setSelectedUrl(url);
  };

  const handleUrlChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const newUrl = e.target.value;
    setUrl(newUrl);
    handleUrlInput(newUrl);

    if (newUrl.trim() === '') {
      setAddresses([]);
      setAddressError(null);
      return;
    }

    try {
      const result = await Radar.autocomplete({ query: newUrl });
      const formattedAddresses = result.addresses
        .filter((address) => address.formattedAddress)
        .map((address) => address.formattedAddress as string);
      setAddresses(formattedAddresses);
      setAddressError(null);
    } catch (err) {
      console.error('Error fetching addresses:', err);
      setAddressError('Error fetching addresses. Please try again.');
    }
  };

  const handleAddressSelect = (address: string) => {
    setSelectedAddress(address);
    handleAddressExtracted(address);
  };

  const handleComplete = () => {
    if (!selectedAddress || !selectedUrl) {
      return;
    }
    onVideoSetupComplete(selectedAddress, selectedUrl);
  };

  return (
    <div className='flex flex-col items-center w-full'>
      <h1 className='text-lg font-semibold text-center block mb-2'>
        View, edit, share or create more videos for your gallery here.
      </h1>
      <label
        className='text-lg font-medium text-center block'
        htmlFor='url-input'
      >
        Enter the URL for the address you want to create a video for:
      </label>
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
              <div className='absolute bg-lightgray p-2 rounded-lg top-[-35px] right-0'>
                Paste a listing URL.
              </div>
            </div>
          )}
        </div>
        {addressError && (
          <div className='text-sm text-red-600 dark:text-red-400 mt-2'>
            {addressError}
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
      {isLoading ? (
        <div className='flex flex-col items-center justify-center mt-4'>
          <ReactLoading
            type='spin'
            color='var(--foreground-color)'
            height={50}
            width={50}
          />
          <p className='text-lg font-semibold text-center mt-4'>
            Hang tight, your video will be ready within 2 minutes...
          </p>
        </div>
      ) : (
        <button
          onClick={handleComplete}
          className='bg-blue-500 text-white py-3 px-6 rounded-full mt-4 z-10 relative'
        >
          Next
        </button>
      )}
      {error && (
        <div className='text-red-600 dark:text-red-400 mt-2 text-sm'>
          Error: {error}
        </div>
      )}
    </div>
  );
};

export default GalleryVideoSetupComponent;
