import { useState } from "react";

const faqs = [
  {
    question: "What is AI image forgery?",
    answer:
      "AI image forgery refers to images that have been manipulated using generative models such as diffusion or inpainting models. These models can alter specific regions of an image while keeping the rest of the image realistic.",
  },
  {
    question: "What dataset is used for training the model?",
    answer:
      "The system is trained using the SAGI-D dataset, which contains thousands of AI inpainted images along with pixel-level ground truth masks indicating the manipulated regions.",
  },
  {
    question: "How does the detection system work?",
    answer:
      "The uploaded image is first preprocessed and then passed through a U-Net based segmentation model. The model analyzes visual inconsistencies and outputs a binary mask highlighting the manipulated regions.",
  },
  {
    question: "What types of images can be analyzed?",
    answer:
      "The system supports common image formats such as JPEG and PNG. Images should contain visual content where potential AI manipulation may be present.",
  },
  {
    question: "Does the system only detect fake images?",
    answer:
      "No. The system goes beyond simple classification and performs localization. It identifies the exact regions in the image that have been manipulated by AI.",
  },
];

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState(null);

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section id="faq" className="bg-white py-24">
      <div className="max-w-7xl mx-auto px-10">

        <h2 className="text-4xl font-semibold text-gray-800">
          Frequently Asked Questions
        </h2>

        <p className="text-gray-600 mt-4 max-w-2xl">
          Common questions about AI image forgery detection and how the system works.
        </p>

        <div className="mt-12 space-y-6">

          {faqs.map((faq, index) => (
            <div key={index} className="border-b border-gray-200 pb-4">

              <button
                onClick={() => toggleFAQ(index)}
                className="flex justify-between items-center w-full text-left"
              >
                <span className="text-lg font-medium text-gray-800">
                  {faq.question}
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
                  {faq.answer}
                </p>
              )}

            </div>
          ))}

        </div>

      </div>
    </section>
  );
};

export default FAQ;