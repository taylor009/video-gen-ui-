import React, { useEffect, useMemo, useState } from 'react';
import { useRouter } from 'next/router';
import { useUser } from '@auth0/nextjs-auth0/client';
import { getUserOrganizations } from '@/services/auth0Service';
import { Bars3Icon, XMarkIcon } from '@heroicons/react/24/solid';
import NavItem from './NavItem';
import MobileNavigation from './MobileNavigation';
import UserPicture from './UserPicture';
import { ThemeToggle } from '@/components';

const Header = () => {
  const router = useRouter();
  const { user } = useUser();
  const [organizationName, setOrganizationName] = useState<string | null>(null);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const memoizedSub = useMemo(() => user?.sub, [user?.sub]);

  useEffect(() => {
    const fetchUserOrganizations = async () => {
      if (memoizedSub) {
        try {
          const organizations = await getUserOrganizations(memoizedSub);
          console.log('Fetched organizations:', organizations);
          if (organizations && organizations.length > 0) {
            setOrganizationName(
              organizations[0].display_name || organizations[0].name,
            );
          } else {
            setOrganizationName(null); // If no organizations found
          }
        } catch (error) {
          console.error('Error fetching user organizations:', error);
          setOrganizationName(null); // Handle error state
        }
      }
    };

    fetchUserOrganizations();
  }, [memoizedSub]);

  const handleLogout = async () => {
    window.location.href = '/api/auth/logout';
  };

  const capitalizeFirstLetter = (string: string) => {
    return string.charAt(0).toUpperCase() + string.slice(1).toLowerCase();
  };

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const isHomePage = router.pathname === '/';

  return (
    <>
      <header className='fixed top-0 left-0 w-full z-50 bg-[var(--background-color)]/90 backdrop-blur-md shadow-md'>
        <div className='container mx-auto flex items-center justify-between px-4 py-4'>
          <div className='flex items-center space-x-4'>
            <div className='organization-name-container'>
              <span className='organization-name text-sm font-medium text-[var(--foreground-color)]'>
                {organizationName
                  ? capitalizeFirstLetter(organizationName)
                  : '           '}
              </span>
            </div>
          </div>
          <nav className='main-nav hidden md:flex flex-1 justify-center space-x-8'>
            <NavItem href='/landing' label='Home' />
            {user && (
              <>
                <NavItem href='/gallery' label='Gallery' />
                <NavItem href='/profile' label='Profile' />
                <NavItem onClick={handleLogout} label='Logout' />
              </>
            )}
            {!user && <NavItem href='/login' label='Login' />}
          </nav>
          <div className='hidden md:flex items-center space-x-4'>
            {user && <UserPicture user={user} />}
            <ThemeToggle />
          </div>
          <div className='md:hidden'>
            <button
              onClick={toggleMobileMenu}
              className='text-[var(--foreground-color)]'
              aria-label='Toggle mobile menu'
            >
              {isMobileMenuOpen ? (
                <XMarkIcon className='h-6 w-6' />
              ) : (
                <Bars3Icon className='h-6 w-6' />
              )}
            </button>
          </div>
        </div>
        {isMobileMenuOpen && (
          <div className='md:hidden'>
            {user && (
              <MobileNavigation user={user} handleLogout={handleLogout} />
            )}
          </div>
        )}
      </header>
      {isHomePage && <div className='h-16'></div>}
      <style>{`
        .organization-name-container {
          max-width: 150px;
          min-width: 150px;
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
        }
        .main-nav {
          flex: 1;
          justify-content: center;
          margin-left: -150px;
        }
        .placeholder-circle {
          width: 40px;
          height: 40px;
          border-radius: 50%;
          background-color: var(--foreground-color);
        }
      `}</style>
    </>
  );
};

export default Header;
