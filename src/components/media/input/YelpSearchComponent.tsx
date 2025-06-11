import React, { useState } from 'react';
import axios from 'axios';

interface Business {
  id: string;
  name: string;
  link: string;
  title: string;
}

interface ApiBusiness {
  biz_link: string;
  biz_name: string;
  biz_title: string;
}

interface YelpSearchComponentProps {
  onBusinessSelect: (business: Business) => void;
}

const YelpSearchComponent: React.FC<YelpSearchComponentProps> = ({
  onBusinessSelect,
}) => {
  const [query, setQuery] = useState('');
  const [businesses, setBusinesses] = useState<Business[]>([]);
  const [location, setLocation] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSearch = async () => {
    setIsLoading(true);
    setError(null);
    if (!location.trim()) {
      setError('Please enter a location.');
      setIsLoading(false);
      return;
    }
    try {
      const apiUrl =
        process.env.NEXT_PUBLIC_BACKEND_HOST || 'https://localhost:8080';
      const response = await axios.post(`${apiUrl}/scrape/yelp/search`, {
        term: query,
        location,
      });
      const mappedBusinesses = response.data.map(
        (biz: ApiBusiness, index: number) => ({
          id: `business-${index}`,
          name: biz.biz_name,
          link: `https://www.yelp.com${biz.biz_link}`,
          title: biz.biz_title,
        }),
      );
      setBusinesses(mappedBusinesses);
    } catch (err) {
      setError('Failed to fetch businesses. Please try again.');
    }
    setIsLoading(false);
  };

  return (
    <div className='flex flex-col items-center mt-8'>
      <input
        type='text'
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder='Enter business name or category'
        className='relative z-10 mt-4 py-4 px-6 border border-gray-300 rounded-md shadow-sm text-sm font-semibold text-gray-200 hover:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-500 w-full'
      />
      <input
        type='text'
        value={location}
        onChange={(e) => setLocation(e.target.value)}
        placeholder='Enter city location'
        className='relative z-10 mt-4 py-4 px-6 border border-gray-300 rounded-md shadow-sm text-sm font-semibold text-gray-200 hover:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-500 w-full'
      />
      <button
        onClick={handleSearch}
        disabled={isLoading}
        className='relative z-10 mt-4 py-4 px-6 border border-gray-300 rounded-md shadow-sm text-sm font-semibold text-gray-200 hover:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-500 w-full'
      >
        {isLoading ? 'Searching...' : 'Search'}
      </button>
      {error && <p className='text-red-500 mt-2'>{error}</p>}
      {businesses.length > 0 && (
        <div className='mt-4 w-full max-w-lg bg-white shadow-lg rounded-lg overflow-hidden'>
          <ul className='max-h-60 overflow-auto'>
            {businesses.map((business, index) => (
              <li
                key={business.id}
                onClick={() => onBusinessSelect(business)}
                className={`flex items-center p-3 hover:bg-gray-100 cursor-pointer ${
                  index < businesses.length - 1
                    ? 'border-b border-gray-200'
                    : ''
                }`}
              >
                <div className='flex flex-col'>
                  <span className='text-black font-semibold'>
                    {business.title}
                  </span>
                  <a
                    href={business.link}
                    target='_blank'
                    rel='noopener noreferrer'
                    className='text-blue-500 hover:text-blue-600 text-sm'
                  >
                    Visit {business.link}
                  </a>
                </div>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
};

export default YelpSearchComponent;
