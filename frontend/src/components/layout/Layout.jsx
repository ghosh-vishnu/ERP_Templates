import { useState, useEffect } from 'react';
import Header from './Header';
import Sidebar from './Sidebar';
import NavHeader from './NavHeader';

const Layout = ({ children }) => {
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    return () => {};
  }, []);

  // Basic inline CSS to make layout visible
  const styles = `
    * { margin: 0; padding: 0; box-sizing: border-box; }
    body { font-family: 'Poppins', sans-serif; background: #f3f3f9; }
    #main-wrapper { display: flex; flex-direction: column; min-height: 100vh; }
    .nav-header { background: #000; padding: 15px 20px; display: flex; justify-content: space-between; align-items: center; }
    .nav-header .brand-logo { color: white; font-weight: bold; text-decoration: none; }
    .nav-header .hamburger { cursor: pointer; }
    .hamburger span { display: block; width: 25px; height: 2px; background: white; margin: 5px 0; }
    .header { background: #000; padding: 15px 20px; color: white; }
    .deznav { width: 250px; background: #f3f3f9; padding: 20px; border-right: 1px solid #e0e0e0; max-height: 100vh; overflow-y: auto; }
    .deznav .metismenu { list-style: none; }
    .deznav .metismenu li { margin: 10px 0; }
    .deznav .metismenu a { color: #6c757d; text-decoration: none; display: flex; align-items: center; gap: 10px; padding: 10px; border-radius: 4px; }
    .deznav .metismenu a:hover { background: #e0e0e0; }
    .content-body { flex: 1; padding: 20px; }
    .page-titles { margin-bottom: 30px; }
    .breadcrumb { list-style: none; display: flex; gap: 10px; }
    .card { background: white; border: none; border-radius: 8px; box-shadow: 0 2px 4px rgba(0,0,0,0.1); margin-bottom: 20px; }
    .card-body { padding: 20px; }
    .row { display: flex; flex-wrap: wrap; gap: 20px; margin-bottom: 20px; }
    .col-xl-3, .col-sm-6 { flex: 1; min-width: 250px; }
    h6 { font-size: 14px; margin-bottom: 5px; color: #6c757d; }
    h3 { font-size: 24px; font-weight: 600; color: #000; }
    .container-fluid { padding: 0; }
  `;

  return (
    <>
      <style>{styles}</style>
      <div id="main-wrapper">
        <NavHeader />
        <div style={{ display: 'flex', flex: 1 }}>
          <Sidebar />
          <div style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
            <Header />
            <div className="content-body">
              {children}
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Layout;

