import { useState } from "react";

const UploadDetection = () => {
  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState(null);
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleFileChange = (e) => {
    const selectedFile = e.target.files[0];

    if (selectedFile) {
      setFile(selectedFile);
      setPreview(URL.createObjectURL(selectedFile));
      setResult(null);
    }
  };

  const handleDetection = async () => {
    if (!file) return;

    setLoading(true);

    const formData = new FormData();
    formData.append("file", file);

    try {
      const response = await fetch("http://localhost:8000/predict", {
        method: "POST",
        body: formData,
      });

      const data = await response.json();
      setResult(data);
    } catch (error) {
      console.error("Detection error:", error);
    }

    setLoading(false);
  };

  return (
    <section id="detect" className="py-24 bg-gray-50">

      <div className="max-w-7xl mx-auto px-10">

        {/* Title */}

        <h2 className="text-4xl font-semibold text-gray-800">
          AI Forgery Detection
        </h2>

        <p className="text-gray-600 mt-3 max-w-2xl">
          Upload an image to analyze whether it contains AI generated
          manipulation. The system highlights forged regions detected
          using a segmentation model trained on the SAGI-D dataset.
        </p>

        {/* Main Grid */}

        <div className="mt-12 grid md:grid-cols-2 gap-12">

          {/* Upload Card */}

          <div className="bg-white p-10 rounded-xl border border-gray-200 shadow-sm">

            <h3 className="text-lg font-medium text-gray-800 mb-4">
              Upload Image
            </h3>

            <div className="border-2 border-dashed border-gray-300 rounded-lg p-10 text-center">

              <input
                type="file"
                accept="image/*"
                onChange={handleFileChange}
                className="mb-6"
              />

              <button
                onClick={handleDetection}
                className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-full"
              >
                Run Detection
              </button>

              {loading && (
                <p className="mt-4 text-blue-600">
                  Analyzing image...
                </p>
              )}

            </div>

          </div>

          {/* Preview + Result */}

          <div className="bg-white p-10 rounded-xl border border-gray-200 shadow-sm">

            <h3 className="text-lg font-medium text-gray-800 mb-4">
              Detection Preview
            </h3>

            {preview ? (
              <img
                src={preview}
                alt="Preview"
                className="rounded-lg shadow-sm max-h-80 mx-auto"
              />
            ) : (
              <p className="text-gray-400 text-sm">
                Upload an image to preview it here.
              </p>
            )}

            {result && (
              <div className="mt-6 border-t pt-4">

                <p className="text-lg font-semibold text-gray-800">
                  Prediction
                </p>

                <p className="text-blue-600 text-xl mt-1">
                  {result?.label}
                </p>

                <p className="text-gray-600 mt-2">
                  Confidence: {result?.confidence}
                </p>

              </div>
            )}

          </div>

        </div>

      </div>

    </section>
  );
};

export default UploadDetection;