import { useState } from "react";

const steps = [
  {
    title: "Step 1: Upload Image",
    description:
      "Upload an image you want to verify. The system accepts common formats such as JPG and PNG and prepares the file for analysis.",
  },
  {
    title: "Step 2: Image Preprocessing",
    description:
      "The uploaded image is resized and normalized so it can be processed efficiently by the deep learning model.",
  },
  {
    title: "Step 3: AI Model Analysis",
    description:
      "A U-Net based segmentation model trained on the SAGI-D dataset analyzes the image and detects patterns of AI generated manipulation.",
  },
  {
    title: "Step 4: View Detection Result",
    description:
      "The system generates a pixel-level mask highlighting manipulated regions and displays the detection result to the user.",
  },
];

const HowItWorks = () => {
  const [openIndex, setOpenIndex] = useState(null);

  const toggleStep = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section id="how" className="bg-gray-50 py-24">
      <div className="max-w-7xl mx-auto px-10">

        <h2 className="text-4xl font-semibold text-gray-800">
          How It Works
        </h2>

        <p className="text-gray-600 mt-4 max-w-2xl">
          Follow these steps to upload an image and detect AI generated
          manipulation using our forgery localization system.
        </p>

        <div className="mt-12 space-y-6">

          {steps.map((step, index) => (
            <div
              key={index}
              className="border-b border-gray-200 pb-4"
            >

              <button
                onClick={() => toggleStep(index)}
                className="flex justify-between items-center w-full text-left"
              >
                <span className="text-lg font-medium text-gray-800">
                  {step.title}
                </span>

                <span
                  className={`transition-transform ${
                    openIndex === index ? "rotate-180" : ""
                  }`}
                >
                  ↓
                </span>
              </button>

              {openIndex === index && (
                <p className="mt-3 text-gray-600 leading-relaxed">
                  {step.description}
                </p>
              )}
            </div>
          ))}

        </div>

      </div>
    </section>
  );
};

export default HowItWorks;