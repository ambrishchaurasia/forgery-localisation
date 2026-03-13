const Footer = () => {
  return (
    <footer className="bg-gray-100 py-12">

      <div className="max-w-7xl mx-auto px-10">

        {/* Project Name */}
        <h3 className="text-xl font-semibold text-gray-800">
          AI Image Forgery Detection
        </h3>

        <p className="text-gray-600 mt-2 max-w-2xl">
          A deep learning based system for detecting and localizing
          AI generated image manipulations using segmentation models
          trained on the SAGI-D dataset.
        </p>

        {/* Divider */}
        <div className="border-t border-gray-300 mt-8 pt-6 flex flex-col md:flex-row justify-between">

          <p className="text-gray-600 text-sm">
            © {new Date().getFullYear()} AI Forgery Detection Project
          </p>

          {/* Developers */}
          <p className="text-gray-600 text-sm mt-2 md:mt-0">
            Developed by: 
            <span className="font-medium"> Ambrish Chaurasiya</span>, 
            <span className="font-medium"> Somansh Goel</span>, 
            <span className="font-medium"> Tanvi Singhal</span>
          </p>

        </div>

      </div>

    </footer>
  );
};

export default Footer;