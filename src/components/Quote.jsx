import React, { useEffect, useState } from "react";
import axios from "axios";

const Quote = () => {
  const [quote, setQuote] = useState("");
  const [author, setAuthor] = useState("");
  const [loading, setLoading] = useState(false);

  const getQuote = async () => {
    setLoading(true);
    try {
      const response = await axios.get("https://api.api-ninjas.com/v1/quotes", {
        headers: { "X-Api-Key": "y6NwWhNGcIZuX6DJdoACWw==8Yowil0fF1ZiHdUC" },
      });
      const quoteData = response.data[0];
      setQuote(quoteData.quote);
      setAuthor(quoteData.author);
      console.log(quoteData);
      
    } catch (error) {
      console.error(error);
      setQuote("Oops! Something went wrong.");
      setAuthor("");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getQuote();
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-600 to-indigo-700 flex items-center justify-center px-4">
      <div className="max-w-xl bg-white bg-opacity-90 backdrop-blur-md rounded-xl shadow-lg p-10 text-center">
        <h1 className="text-4xl font-extrabold text-indigo-900 mb-8">Quote of the Day</h1>

        {loading ? (
          <p className="text-indigo-700 italic text-lg">Loading...</p>
        ) : (
          <>
            <p className="text-xl text-gray-800 mb-6 font-semibold leading-relaxed">“{quote}”</p>
            <p className="text-indigo-900 text-lg font-medium mb-8">— {author || "Unknown"}</p>
          </>
        )}

        <div className="flex justify-center gap-6">
          <button
            onClick={getQuote}
            disabled={loading}
            className="px-6 py-3 bg-indigo-600 hover:bg-indigo-700 active:bg-indigo-800 text-white font-semibold rounded-lg transition"
          >
            New Quote
          </button>

          <a
            href={`https://twitter.com/intent/tweet?text=${encodeURIComponent(
              `"${quote}" — ${author}`
            )}`}
            target="_blank"
            rel="noopener noreferrer"
            className="px-6 py-3 border border-indigo-600 text-indigo-600 font-semibold rounded-lg hover:bg-indigo-600 hover:text-white transition"
          >
            Share on Twitter
          </a>
        </div>
      </div>
    </div>
  );
};

export default Quote;
