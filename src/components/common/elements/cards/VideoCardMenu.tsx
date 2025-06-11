import React, { Fragment } from 'react';
import { Menu, Transition } from '@headlessui/react';
import { FiMoreHorizontal, FiDownload, FiShare, FiTrash } from 'react-icons/fi';
import ReactLoading from 'react-loading';
import { RWebShare } from 'react-web-share';
import { useTheme } from 'next-themes';

interface VideoCardMenuProps {
  videoUrl: string;
  videoKey: string;
  title: string;
  description: string;
  isDownloading: boolean;
  onDownload: (url: string, filename: string) => void;
  onShare: (videoKey: string) => void;
  onDelete: (videoKey: string) => void;
  isPageLoaded: boolean;
}

const VideoCardMenu: React.FC<VideoCardMenuProps> = ({
  videoUrl,
  videoKey,
  title,
  description,
  isDownloading,
  onDownload,
  onShare,
  onDelete,
  isPageLoaded,
}) => {
  const { resolvedTheme } = useTheme();

  return (
    <Menu as='div' className='relative inline-block text-left'>
      <div className='-mb-3.5'>
        <Menu.Button>
          <FiMoreHorizontal
            size={30}
            className='text-gray-500 hover:text-teal-500 transition-all duration-300'
          />
        </Menu.Button>
      </div>
      {isPageLoaded && (
        <Transition
          as={Fragment}
          enter='transition ease-out duration-100'
          enterFrom='transform opacity-0 scale-95'
          enterTo='transform opacity-100 scale-100'
          leave='transition ease-in duration-75'
          leaveFrom='transform opacity-100 scale-100'
          leaveTo='transform opacity-0 scale-95'
        >
          <Menu.Items
            className={`absolute mt-2 w-48 origin-top-right ${
              resolvedTheme === 'dark'
                ? 'bg-gray-800 text-white'
                : 'bg-white text-black'
            } divide-y divide-gray-100 rounded-md shadow-lg ring-1 ring-black ring-opacity-5 focus:outline-none z-50`}
            style={{
              top: '100%',
              left: '-200px', // Adjust this value to move the dropdown further to the left
            }}
          >
            <div className='py-1'>
              <Menu.Item>
                {({ active }) => (
                  <button
                    className={`${
                      active
                        ? resolvedTheme === 'dark'
                          ? 'bg-gray-700 text-white'
                          : 'bg-gray-100 text-gray-900'
                        : resolvedTheme === 'dark'
                          ? 'text-white'
                          : 'text-gray-700'
                    } group flex items-center px-4 py-2 text-sm w-full`}
                    onClick={() =>
                      onDownload(videoUrl, `${title} - ${description}.mp4`)
                    }
                    disabled={isDownloading}
                  >
                    {isDownloading ? (
                      <ReactLoading type='spin' height={20} width={20} />
                    ) : (
                      <FiDownload className='mr-3' aria-hidden='true' />
                    )}
                    Download
                  </button>
                )}
              </Menu.Item>
              <Menu.Item>
                {({ active }) => (
                  <RWebShare
                    data={{
                      text: 'Checkout this video I made at editora.ai',
                      url: videoUrl,
                      title: 'Editora AI',
                    }}
                  >
                    <button
                      className={`${
                        active
                          ? resolvedTheme === 'dark'
                            ? 'bg-gray-700 text-white'
                            : 'bg-gray-100 text-gray-900'
                          : resolvedTheme === 'dark'
                            ? 'text-white'
                            : 'text-gray-700'
                      } group flex items-center px-4 py-2 text-sm w-full`}
                      onClick={() => onShare(videoKey)}
                    >
                      <FiShare className='mr-3' aria-hidden='true' />
                      Share
                    </button>
                  </RWebShare>
                )}
              </Menu.Item>
              <Menu.Item>
                {({ active }) => (
                  <button
                    className={`${
                      active
                        ? resolvedTheme === 'dark'
                          ? 'bg-gray-700 text-white'
                          : 'bg-gray-100 text-gray-900'
                        : resolvedTheme === 'dark'
                          ? 'text-white'
                          : 'text-gray-700'
                    } group flex items-center px-4 py-2 text-sm w-full`}
                    onClick={() => onDelete(videoKey)}
                  >
                    <FiTrash className='mr-3' aria-hidden='true' />
                    Delete
                  </button>
                )}
              </Menu.Item>
            </div>
          </Menu.Items>
        </Transition>
      )}
    </Menu>
  );
};

export default VideoCardMenu;
