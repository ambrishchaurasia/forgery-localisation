const ResultViewer = ({ result, preview }) => {

  if (!result) {
    return null;
  }

  return (
    <div className="mt-12">

      <h3 className="text-2xl font-semibold text-gray-800 mb-6">
        Detection Result
      </h3>

      <div className="grid md:grid-cols-2 gap-10">

        {/* Image */}
        <div>
          <p className="text-sm text-gray-500 mb-2">
            Uploaded Image
          </p>

          <img
            src={preview}
            className="rounded-lg shadow-md"
          />
        </div>

        {/* Result */}
        <div>

          <p className="text-lg font-semibold">
            Prediction
          </p>

          <p className="text-blue-600 text-xl mt-2">
            {result?.label}
          </p>

          <p className="text-gray-600 mt-2">
            Confidence: {result?.confidence}
          </p>

        </div>

      </div>

    </div>
  );
};

export default ResultViewer;