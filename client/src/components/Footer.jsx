export function Footer({ onNavigate }) {
  return (
    <footer className="bg-gray-900 text-white mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          <div>
            <h3 className="text-2xl font-bold mb-4 text-orange-400">MyBlog</h3>
            <p className="text-gray-400 leading-relaxed">
              Your daily source of inspiration and knowledge. Explore stories that matter.
            </p>
          </div>
          <div>
            <h3 className="text-xl font-bold mb-4">Quick Links</h3>
            <ul className="space-y-3 text-gray-400">
              <li>
                <button onClick={() => onNavigate('home')} className="hover:text-orange-400 transition">
                  Home
                </button> 
              </li>
              <li>
                <button onClick={() => onNavigate('about')} className="hover:text-orange-400 transition">
                  About
                </button>
              </li>
              <li>
                <button className="hover:text-orange-400 transition">
                  Contact
                </button>
              </li>
            </ul>
          </div>
          <div>
            <h3 className="text-xl font-bold mb-4">Follow Us</h3>
            <div className="flex space-x-4">
              <button className="text-gray-400 hover:text-orange-400 transition">
                Twitter
              </button>
              <button className="text-gray-400 hover:text-orange-400 transition">
                Facebook
              </button>
              <button className="text-gray-400 hover:text-orange-400 transition">
                Instagram
              </button>
            </div>
          </div>
        </div>
        <div className="mt-10 pt-8 border-t border-gray-800 text-center text-gray-400">
          <p>&copy; 2025 MyBlog. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
