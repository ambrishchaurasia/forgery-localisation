const Navbar = () => {
  return (
    <nav className="fixed top-0 left-0 w-full z-50 
    backdrop-blur-md bg-white/60 border-b border-gray-200">

      <div className="max-w-7xl mx-auto px-10 py-4 flex justify-between items-center">

        <h1 className="font-semibold text-lg">
          AI Forgery Detection
        </h1>

        <div className="flex gap-8 text-gray-700">

          <a href="#home" className="hover:text-black">
            Home
          </a>

          <a href="#detect" className="hover:text-black">
            Detect
          </a>

          <a href="#how" className="hover:text-black">
            How It Works
          </a>

          <a href="#faq" className="hover:text-black">
            FAQ
          </a>

        </div>

      </div>

    </nav>
  );
};

export default Navbar;