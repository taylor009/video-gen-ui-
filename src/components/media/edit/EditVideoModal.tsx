import React, { useState } from 'react';
import { Dialog, Transition } from '@headlessui/react';
import { Fragment } from 'react';
import { Video } from '@/services/videoService';

interface EditVideoModalProps {
  video: Video;
  isOpen: boolean;
  onClose: () => void;
  onSave: (
    videoKey: string,
    data: { title: string; description: string },
  ) => void;
}

const EditVideoModal: React.FC<EditVideoModalProps> = ({
  video,
  isOpen,
  onClose,
  onSave,
}) => {
  const [title, setTitle] = useState(video.title || '');
  const [description, setDescription] = useState(video.description || '');
  const [isSaving, setIsSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSave = async () => {
    setIsSaving(true);
    try {
      onSave(video.videoKey, { title, description });
      setIsSaving(false);
      onClose();
    } catch (e) {
      setError('Failed to save updates. Please try again.');
      setIsSaving(false);
    }
  };

  return (
    <Transition show={isOpen} as={Fragment}>
      <Dialog
        as='div'
        className='fixed inset-0 z-50 overflow-y-auto'
        onClose={onClose}
      >
        <div className='min-h-screen px-4 text-center'>
          <Transition.Child
            as={Fragment}
            enter='ease-out duration-300'
            enterFrom='opacity-0'
            enterTo='opacity-100'
            leave='ease-in duration-200'
            leaveFrom='opacity-100'
            leaveTo='opacity-0'
          >
            <Dialog.Overlay className='fixed inset-0 bg-black bg-opacity-50' />
          </Transition.Child>

          <span
            className='inline-block h-screen align-middle'
            aria-hidden='true'
          >
            &#8203;
          </span>

          <Transition.Child
            as={Fragment}
            enter='ease-out duration-300'
            enterFrom='opacity-0 scale-95'
            enterTo='opacity-100 scale-100'
            leave='ease-in duration-200'
            leaveFrom='opacity-100 scale-100'
            leaveTo='opacity-0 scale-95'
          >
            <div className='inline-block w-full max-w-md p-6 my-8 overflow-hidden text-left align-middle transition-all transform bg-white dark:bg-gray-800 shadow-xl rounded-lg'>
              <Dialog.Title
                as='h2'
                className='text-3xl font-bold mb-6 text-gray-900 dark:text-white text-center'
              >
                Edit Video Details
              </Dialog.Title>
              {error && <p className='text-red-500 text-center'>{error}</p>}
              <div className='mb-6'>
                <label className='block text-sm font-medium mb-2 text-gray-900 dark:text-gray-200'>
                  Title:
                </label>
                <input
                  type='text'
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className='form-input mt-1 py-3 px-4 block w-full rounded-lg border-gray-300 dark:border-gray-600 bg-gray-50 dark:bg-gray-700 shadow-sm text-gray-900 dark:text-white focus:border-blue-500 focus:ring-blue-500 transition-all duration-300'
                />
              </div>
              <div className='mb-6'>
                <label className='block text-sm font-medium mb-2 text-gray-900 dark:text-gray-200'>
                  Description:
                </label>
                <textarea
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  className='form-textarea mt-1 py-3 px-4 block w-full rounded-lg border-gray-300 dark:border-gray-600 bg-gray-50 dark:bg-gray-700 shadow-sm text-gray-900 dark:text-white focus:border-blue-500 focus:ring-blue-500 transition-all duration-300'
                />
              </div>
              <div className='flex justify-end space-x-4'>
                <button
                  onClick={onClose}
                  className='px-6 py-3 bg-gray-300 text-gray-700 font-semibold rounded-lg shadow-lg hover:bg-gray-400 transition-colors duration-300 ease-in-out'
                >
                  Cancel
                </button>
                <button
                  onClick={handleSave}
                  className='px-6 py-3 bg-blue-600 text-white font-semibold rounded-lg shadow-lg hover:bg-blue-700 transition-colors duration-300 ease-in-out'
                  disabled={isSaving}
                >
                  {isSaving ? 'Saving...' : 'Save'}
                </button>
              </div>
            </div>
          </Transition.Child>
        </div>
      </Dialog>
    </Transition>
  );
};

export default EditVideoModal;
