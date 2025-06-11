import React, { useState } from 'react';
import { useRouter } from 'next/router';
import Header from '@/components/common/navigation/Header';
import { withPageAuthRequired } from '@auth0/nextjs-auth0';
import axios from 'axios';
import {
  ChooseVibeComponent,
  VideoDetails,
} from '@/components/media/edit/ChooseVibeComponent.tsx';

const UploadPage: React.FC = () => {
  const [uploadedFiles, setUploadedFiles] = useState<File[]>([]);
  const [videoDetails, setVideoDetails] = useState<VideoDetails>({
    title: '',
    theme: '',
    description: '',
    address: '',
    videoUrl: '',
  });
  const [uploadError, setUploadError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [isDetailsStep, setIsDetailsStep] = useState(false);
  const router = useRouter();

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    if (event.target.files) {
      const filesArray = Array.from(event.target.files);
      setUploadedFiles((prevFiles) => [...prevFiles, ...filesArray]);
    }
  };

  const handleUploadFiles = async () => {
    if (uploadedFiles.length < 10) {
      setUploadError('Please upload at least 10 photos.');
      return;
    }

    const formData = new FormData();
    uploadedFiles.forEach((file) => {
      formData.append('files', file);
    });

    setIsLoading(true);
    try {
      const response = await axios.post('/api/upload', formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });

      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      setVideoDetails((prevDetails: any) => ({
        ...prevDetails,
        videoUrl: response.data.videoUrl,
      }));

      setIsLoading(false);
      setUploadError(null);
      setIsDetailsStep(true);
    } catch (error) {
      console.error('Error uploading files:', error);
      setUploadError('Error uploading files. Please try again.');
      setIsLoading(false);
    }
  };

  const handleRemoveFile = (index: number) => {
    setUploadedFiles((prevFiles) =>
      prevFiles.filter((_file, i) => i !== index),
    );
  };

  const handleSubmitVibe = async (details: VideoDetails): Promise<boolean> => {
    setVideoDetails(details);
    return new Promise((resolve) => {
      router.push('/create-video').then(() => resolve(true));
    });
  };

  return (
    <div className='relative min-h-screen bg-gradient-animation text-[var(--foreground-color)]'>
      <Header />
      <div className='absolute inset-0 bg-gradient-animation opacity-30'></div>
      <main className='flex items-center justify-center min-h-screen'>
        <div className='bg-white bg-opacity-10 backdrop-blur-md shadow-md rounded-lg mx-4 md:mx-12 lg:mx-24 xl:mx-48 p-6 md:p-12 z-10'>
          <h1 className='text-4xl font-bold text-[var(--foreground-color)] mb-8 text-center'>
            Upload Your Photos or Videos
          </h1>
          {uploadError && (
            <div className='text-red-600 bg-red-50 border border-red-400 p-4 rounded-lg mb-4'>
              Error: {uploadError}
            </div>
          )}
          {isDetailsStep ? (
            <ChooseVibeComponent
              onSubmitVibe={handleSubmitVibe}
              address={videoDetails.address}
              videoUrl={videoDetails.videoUrl}
            />
          ) : (
            <>
              <div className='uploaded-files grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 mb-4'>
                {uploadedFiles.map((file, index) => (
                  <div
                    key={index}
                    className='relative shadow-md rounded-lg overflow-hidden'
                  >
                    <img
                      src={URL.createObjectURL(file)}
                      alt={file.name}
                      className='w-full h-40 object-cover'
                    />
                    <button
                      onClick={() => handleRemoveFile(index)}
                      className='absolute top-2 right-2 bg-red-600 text-white rounded-full p-1 hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-opacity-50 transition ease-in-out duration-150 text-xs leading-none'
                      style={{ width: '24px', height: '24px', lineHeight: '1' }}
                    >
                      X
                    </button>
                  </div>
                ))}
              </div>
              <div className='mb-6 text-center'>
                <label className='px-6 py-3 bg-gradient-to-r from-teal-500 to-green-400 text-white rounded-full shadow-lg hover:shadow-xl transform hover:-translate-y-1 transition-all duration-300 min-w-[100px] cursor-pointer'>
                  Choose Files
                  <input
                    type='file'
                    multiple
                    accept='image/*'
                    onChange={handleFileChange}
                    className='hidden'
                  />
                </label>
              </div>
              <div className='text-center'>
                <button
                  onClick={handleUploadFiles}
                  className='px-6 py-3 bg-gradient-to-r from-blue-600 to-teal-600 text-white rounded-full shadow-lg hover:shadow-xl transform hover:-translate-y-1 transition-all duration-300 min-w-[100px] cursor-pointer'
                  disabled={isLoading}
                >
                  {isLoading ? 'Uploading...' : 'Upload'}
                </button>
              </div>
            </>
          )}
        </div>
      </main>
    </div>
  );
};

export const getServerSideProps = withPageAuthRequired();

export default UploadPage;
