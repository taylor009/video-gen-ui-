import React, { useEffect, useState } from 'react';
import { useTheme } from 'next-themes';
import { MoonIcon, SparklesIcon } from '@heroicons/react/24/solid';

const ThemeToggle = () => {
  const { resolvedTheme, setTheme } = useTheme();
  const otherTheme = resolvedTheme === 'dark' ? 'light' : 'dark';
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <button
      type='button'
      aria-label={mounted ? `Switch to ${otherTheme} theme` : 'Toggle theme'}
      className='group rounded-full px-3 py-2 transition'
      onClick={() => setTheme(otherTheme)}
    >
      <SparklesIcon className='h-6 w-6 fill-zinc-100 stroke-zinc-500 transition group-hover:fill-zinc-200 group-hover:stroke-zinc-700 dark:hidden' />
      <MoonIcon className='hidden h-6 w-6 fill-zinc-700 stroke-zinc-500 transition dark:block' />
    </button>
  );
};

export default ThemeToggle;
