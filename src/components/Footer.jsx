import { Heart } from 'lucide-react';


const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-center">
          <div className="flex items-center space-x-2 mb-4 md:mb-0">
            <Heart className="w-8 h-8 text-rose-500" />
            <span className="text-2xl font-bold">Hope Foundation</span>
          </div>
          <div className="text-gray-400 text-center md:text-right">
            <p>© 2026 Hope Foundation. All rights reserved.</p>
            <p className="text-sm mt-2">Making the world a better place, one step at a time.</p>
          </div>
        </div>
      </div>
    </footer>
  );
};
export default Footer;
