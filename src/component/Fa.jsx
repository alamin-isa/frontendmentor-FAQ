import { useState } from "react";
import data from "../../data.json";

const Faq = () => {
  const [openIndex, setOpenIndex] = useState(null);
  const toggle = (i) => setOpenIndex((prev) => (prev === i ? null : i));

  return (
    <div className="bg-white max-w-md shadow-2xl mx-auto p-6 rounded-2xl">
      <main>
        {data.map(({ question, answer }, index) => (
          <div key={index} className="border-b last:border-b-0 py-3">
            <button
              onClick={() => toggle(index)}
              className="flex justify-between items-center gap-4 py-1.5 w-full text-left cursor-pointer"
              aria-expanded={openIndex === index}
            >
              <h2 className="text-left">{question}</h2>
              <span className="text-xl">{openIndex === index ? "−" : "+"}</span>
            </button>

            {openIndex === index && (
              <p className="mt-2 text-gray-600">{answer}</p>
            )}
          </div>
        ))}
      </main>
    </div>
  );
};

export default Faq;
