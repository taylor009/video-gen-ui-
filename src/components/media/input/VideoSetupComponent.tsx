import React, { useState } from 'react';
import Header from '@/components/common/navigation/Header';
import AddressInputComponent from '@/components/media/input/AddressInputComponent';
import ReactLoading from 'react-loading';

interface VideoSetupComponentProps {
  onVideoSetupComplete: (
    selectedAddress?: string,
    selectedUrl?: string,
  ) => void;
  isLoading: boolean;
  error: string | null;
}

const VideoSetupComponent: React.FC<VideoSetupComponentProps> = ({
  onVideoSetupComplete,
  isLoading,
  error,
}) => {
  const [selectedAddress, setSelectedAddress] = useState<string | null>(null);
  const [selectedUrl, setSelectedUrl] = useState<string | null>(null);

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
    // Logic to extract the street from the full address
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
    console.log('No commas found in address:', address);
    return address; // Return original address if no commas are found
  };

  const handleAddressExtracted = (address: string) => {
    const street = extractStreetFromAddress(address);
    console.log('Extracted street:', street);
    setSelectedAddress(street);
  };

  const handleUrlInput = (url: string) => {
    console.log('URL input:', url);
    setSelectedUrl(url);
  };

  const handleComplete = () => {
    if (!selectedAddress || !selectedUrl) {
      console.log('Both selected address and selected URL must be provided');
      return;
    }
    console.log('VideoSetupComponent complete:', {
      selectedAddress,
      selectedUrl,
    });
    onVideoSetupComplete(selectedAddress, selectedUrl);
  };

  return (
    <div className='relative w-full min-h-screen bg-gradient-animation text-[var(--foreground-color)] overflow-hidden'>
      <Header />
      <div className='absolute inset-0 bg-gradient-animation opacity-30 z-0'></div>
      <div className='container mx-auto min-h-screen flex flex-col items-center pt-40 z-10'>
        <div className='flex flex-col items-center mt-16 w-full'>
          <label
            className='text-lg font-semibold text-center block'
            htmlFor='url-input'
          >
            Enter the URL for the address you want to create a video for:
          </label>
          <AddressInputComponent
            onAddressExtracted={handleAddressExtracted}
            onUrlInput={handleUrlInput}
          />
          {isLoading ? (
            <div className='flex flex-col items-center mt-4'>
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
              className='bg-blue-500 text-white py-3 px-6 rounded-full mt-4 z-20 relative'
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
      </div>
    </div>
  );
};

export default VideoSetupComponent;
