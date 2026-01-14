import { useState } from "react";
import data from "../../data.json";
const Faq = () => {
  const [openIndex, setOpenIndex] = useState(null);
  const toggle = (i) => setOpenIndex((prev) => (prev === i ? null : i));
  return (
    <div className="bg-white max-w-md shadow-2xl mx-auto p-6 rounded-2xl">
      <main>
        {data.map(({ question, answer }, index) => (
          <div key={index}>
            <button
              className="flex w-full justify-between gap-5 py-1.5 cursor-pointer my-5"
              onClick={() => toggle(index)}
              aria-expanded={openIndex === index}
            >
              <h2 className="text-left">{question}</h2>
              <span className="text-xl">{openIndex === index ? "-" : "+"}</span>
            </button>

            {openIndex === index && (
              <p className="text-justify my-3 text-gray-600">{answer}</p>
            )}
          </div>
        ))}
      </main>
    </div>
  );
};

export default Faq;
