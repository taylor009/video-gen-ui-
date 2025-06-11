import React, { useEffect, useRef, useState } from 'react';
import { CircularProgressbar, buildStyles } from 'react-circular-progressbar';
import 'react-circular-progressbar/dist/styles.css';
import { createVideoFromImages } from '@/services/videoService.ts';

interface UploadMediaComponentProps {
  storyId: string;
  onUploadComplete?: (
    success: boolean,
    storyId: string,
    message?: string,
  ) => void;
  sessionToken: string;
  onFileChange: (event: React.ChangeEvent<HTMLInputElement>) => void;
  address: string;
  videoUrl: string;
}

const UploadMediaComponent: React.FC<UploadMediaComponentProps> = ({
  storyId,
  onUploadComplete,
  onFileChange,
  // sessionToken,
  address,
  videoUrl,
}) => {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [uploadStatus, setUploadStatus] = useState('idle');
  const [progress, setProgress] = useState(0);
  const [selectedImages, setSelectedImages] = useState<string[]>([]);
  const [uploadSuccess, setUploadSuccess] = useState(false);

  const handleFileChange = async (
    event: React.ChangeEvent<HTMLInputElement>,
  ) => {
    onFileChange(event);
    const files = event.target.files ? Array.from(event.target.files) : [];
    if (!files.length) return;

    const imageUrls = files.map((file) => URL.createObjectURL(file));
    setSelectedImages(imageUrls);

    setUploadStatus('uploading');
    setProgress(0);

    const uploadMediaPayload = new FormData();
    files.forEach((file) => uploadMediaPayload.append('files', file));
    uploadMediaPayload.append('storyId', storyId);

    try {
      await createVideoFromImages(uploadMediaPayload);
      setUploadStatus('success');
      setUploadSuccess(true);
      onUploadComplete?.(true, storyId, 'Upload successful.');
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
    } catch (error: any) {
      setUploadStatus('error');
      onUploadComplete?.(false, storyId, error.message);
    }
  };

  useEffect(() => {
    return () => {
      selectedImages.forEach(URL.revokeObjectURL);
    };
  }, [selectedImages]);

  useEffect(() => {
    if (uploadSuccess) {
      onUploadComplete?.(true, storyId, 'Upload successful.');
    }
  }, [storyId, uploadSuccess]);

  const handleRemoveImage = (index: number) => {
    setSelectedImages((prevImages) => prevImages.filter((_, i) => i !== index));
  };

  return (
    <div className='flex flex-col items-center justify-center p-4 text-gray-200'>
      <input
        ref={fileInputRef}
        type='file'
        multiple
        onChange={handleFileChange}
        className='hidden'
      />
      <button
        onClick={() => fileInputRef.current?.click()}
        className='mt-4 py-2 px-4 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-white bg-gray-700 hover:bg-gray-800 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-500 transition-all duration-300'
      >
        {uploadStatus === 'idle' ? 'Upload Files' : 'Upload More Files'}
      </button>
      {uploadStatus === 'uploading' && (
        <div className='mt-4 w-full'>
          <CircularProgressbar
            value={progress}
            text={`${progress}%`}
            styles={buildStyles({
              textColor: '#E5E7EB',
              pathColor: '#3B82F6',
              trailColor: '#374151',
            })}
          />
        </div>
      )}
      {uploadStatus === 'success' && (
        <p className='mt-2 text-green-500'>Upload successful!</p>
      )}
      {uploadStatus === 'error' && (
        <p className='mt-2 text-red-500'>Error uploading files.</p>
      )}

      <div className='image-preview grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 mt-4'>
        {selectedImages.map((url, index) => (
          <div key={index} className='image-card relative'>
            <img src={url} alt='Preview' className='rounded-md shadow-lg' />
            <button
              onClick={() => handleRemoveImage(index)}
              className='absolute top-2 right-2 text-white bg-red-600 hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500 rounded-full p-1 transition-all duration-300'
            >
              Remove
            </button>
          </div>
        ))}
      </div>
      {uploadStatus === 'success' && (
        <button
          onClick={() =>
            onUploadComplete?.(true, storyId, 'Upload successful.')
          }
          className='mt-4 py-2 px-4 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-white bg-gray-700 hover:bg-gray-800 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-500 transition-all duration-300'
        >
          Proceed to Next Step
        </button>
      )}

      <div className='mt-4 w-full'>
        <h3 className='text-lg font-semibold'>Address: {address}</h3>
        <h3 className='text-lg font-semibold'>Video URL: {videoUrl}</h3>
      </div>
    </div>
  );
};

export default UploadMediaComponent;
