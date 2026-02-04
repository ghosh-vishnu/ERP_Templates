import { useState, useEffect } from 'react';
import Header from './Header';
import Sidebar from './Sidebar';
import NavHeader from './NavHeader';

const Layout = ({ children }) => {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Simulate preloader
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 1000);

    return () => clearTimeout(timer);
  }, []);

  return (
    <>
      {isLoading && (
        <div id="preloader">
          <div className="lds-ripple">
            <div></div>
            <div></div>
          </div>
        </div>
      )}
      <div id="main-wrapper">
        <NavHeader />
        <Header />
        <Sidebar />
        <div className="content-body">
          {children}
        </div>
      </div>
    </>
  );
};

export default Layout;

