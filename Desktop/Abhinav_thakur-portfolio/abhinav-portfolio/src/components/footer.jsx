import React from 'react';

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white py-10 px-4 mt-10 text-center">
      <div className="space-x-4 text-sm">
        <a
          href="https://www.geeksforgeeks.org/about/"
          className="hover:underline text-gray-300"
          target="_blank"
          rel="noopener noreferrer"
        >
          About Us
        </a>
        |
        <a
          href="https://www.geeksforgeeks.org/legal/privacy-policy/"
          className="hover:underline text-white-300"
          target="_blank"
          rel="noopener noreferrer"
        >
          Privacy Policy
        </a>
        |
        <a
          href="https://accounts.zoho.in/signin?servicename=ZohoRecruit&hide_signup=false&serviceurl=%2Frecruit%2FIAMSecurityError.do%3Fisload%3Dtrue&hide_secure=true"
          className="hover:underline text-white-300"
          target="_blank"
          rel="noopener noreferrer"
        >
          Careers
        </a>
      </div>

      <p className="text-xs text-white-500 mt-2">
        © GeeksforGeeks, Some rights reserved
      </p>
    </footer>
  );
};

export default Footer;
