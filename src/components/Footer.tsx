import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="text-black py-6 mt-16 max-w-5xl mx-auto px-6 md:px-12">
      <div className="flex flex-row justify-between items-center w-full">
        <p className="text-sm">&copy; Copyright 11 RPL 2</p>
        <p className="text-sm">Powered by a.inz</p>
      </div>
    </footer>
  );
};

export default Footer;
