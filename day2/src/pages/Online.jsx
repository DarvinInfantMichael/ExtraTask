import { useRef, useState } from "react";

const Online = () => {
  const [answer, setAnswer] = useState("");
  const [message, setMessage] = useState("");

  const textRef = useRef();
  const countRef = useRef(0);

  const handleChange = (e) => {
    setAnswer(e.target.value);
    countRef.current = e.target.value.length;
  };

  const handleSubmit = () => {
    setMessage("Answer Submitted Successfully");

    setAnswer("");

    countRef.current = 0;

    textRef.current.focus();
  };

  return (
    <div className="min-h-screen bg-gray-100 flex justify-center items-center p-6">
      <div className="w-full max-w-2xl bg-white shadow-lg rounded-lg p-8">

        <h1 className="text-3xl font-bold text-center mb-6">
          Online Exam System
        </h1>

        <h2 className="text-lg font-semibold mb-4">
          Question: What is React?
        </h2>

        <textarea
          ref={textRef}
          rows="6"
          value={answer}
          onChange={handleChange}
          placeholder="Enter your answer"
          className="w-full border rounded-md p-3 resize-none focus:outline-none focus:ring-2 focus:ring-blue-500"
        ></textarea>

        <p className="mt-3 text-gray-700">
          Characters Typed: <span className="font-semibold">{countRef.current}</span>
        </p>

        <button
          onClick={handleSubmit}
          className="mt-5 w-full bg-blue-600 text-white py-2 rounded-md hover:bg-blue-700 transition"
        >
          Submit Answer
        </button>

        {message && (
          <h3 className="mt-5 text-center text-green-600 font-semibold">
            {message}
          </h3>
        )}

      </div>
    </div>
  );
};

export default Online;