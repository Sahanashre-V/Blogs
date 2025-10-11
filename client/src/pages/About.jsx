export function About() {
  return (
    <div className="bg-gradient-to-b from-orange-50 to-white min-h-screen">
      <div className="bg-gradient-to-r from-orange-500 to-orange-600 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold">About Us</h1>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="bg-white rounded-2xl shadow-xl p-10">
          <h2 className="text-3xl font-bold text-gray-800 mb-6">Welcome to MyBlog</h2>
          
          <div className="space-y-6 text-gray-700 text-lg leading-relaxed">
            <p>
              MyBlog is your go-to destination for insightful articles, engaging stories, 
              and thought-provoking content across various topics. We believe in the power 
              of words to inspire, educate, and connect people from all walks of life.
            </p>

            <h3 className="text-2xl font-bold text-gray-800 mt-10 mb-4">Our Mission</h3>
            <p>
              Our mission is to create a platform where ideas flourish and knowledge is 
              shared freely. We strive to bring you high-quality content that enriches 
              your daily life and broadens your perspective.
            </p>

            <h3 className="text-2xl font-bold text-gray-800 mt-10 mb-4">What We Offer</h3>
            <ul className="space-y-3 ml-6">
              <li className="flex items-start">
                <span className="text-orange-600 mr-3 mt-1">•</span>
                <span>In-depth articles on technology, lifestyle, and culture</span>
              </li>
              <li className="flex items-start">
                <span className="text-orange-600 mr-3 mt-1">•</span>
                <span>Expert insights and analysis</span>
              </li>
              <li className="flex items-start">
                <span className="text-orange-600 mr-3 mt-1">•</span>
                <span>Engaging stories from talented writers</span>
              </li>
              <li className="flex items-start">
                <span className="text-orange-600 mr-3 mt-1">•</span>
                <span>A community of passionate readers and contributors</span>
              </li>
            </ul>

            <h3 className="text-2xl font-bold text-gray-800 mt-10 mb-4">Get In Touch</h3>
            <p>
              We would love to hear from you! Whether you have feedback, story ideas, or 
              just want to say hello, feel free to reach out to us.
            </p>

            <div className="mt-8 p-6 bg-orange-50 rounded-xl border-2 border-orange-100">
              <p className="text-gray-700 space-y-2">
                <strong className="block text-gray-900">Email:</strong> 
                <span className="text-orange-600">contact@myblog.com</span>
                <br />
                <strong className="block text-gray-900 mt-3">Twitter:</strong> 
                <span className="text-orange-600">@myblog</span>
                <br />
                <strong className="block text-gray-900 mt-3">Instagram:</strong> 
                <span className="text-orange-600">@myblog</span>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}