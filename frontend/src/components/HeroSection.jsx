const HeroSection = () => {
  return (
    <section
      id="home"
      className="min-h-screen flex items-center bg-gray-50 pt-24"
    >
      <div className="max-w-7xl mx-auto px-10 w-full grid md:grid-cols-2 items-center gap-12">

        <div>
          <h1 className="text-5xl font-semibold text-gray-800 leading-tight">
            AI Image Forgery Detection & Localization
          </h1>

          <p className="mt-6 text-lg text-gray-600">
            Detect AI generated image manipulations and identify
            manipulated regions using segmentation models trained on
            the SAGI-D dataset.
          </p>

          <a href="#detect">
            <button className="mt-8 bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-full">
              Try Detection
            </button>
          </a>
        </div>

        <div className="flex justify-center">
          <img
            src="/comparison.png"
            alt="AI vs Real"
            className="w-[550px]"
          />
        </div>

      </div>
    </section>
  );
};

export default HeroSection;