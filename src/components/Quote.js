import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchQuote } from "../features/quoteSlice";
import styles from "./styles.module.css";

const gradients = [
  "linear-gradient(135deg, #ffecd2 0%, #fcb69f 100%)",
  "linear-gradient(135deg, #d4fc79 0%, #96e6a1 100%)",
  "linear-gradient(135deg, #a1c4fd 0%, #c2e9fb 100%)",
  "linear-gradient(135deg, #fbc2eb 0%, #a6c1ee 100%)",
  "linear-gradient(135deg, #fddb92 0%, #d1fdff 100%)",
];

const Quote = () => {
  const dispatch = useDispatch();
  const { text, author, status, error } = useSelector((state) => state.quote);

  const [index, setIndex] = useState(0);

  const changeBackground = () => {
    setIndex((prev) => (prev + 1) % gradients.length);
  };

  useEffect(() => {
    dispatch(fetchQuote()).then(() => changeBackground());
  }, [dispatch]);

  const handleNewQuote = () => {
    dispatch(fetchQuote()).then(() => changeBackground());
  };

  return (
    <div className={styles.container} style={{ background: gradients[index] }}>
      <h2 className={styles.title}>Random Quote Generator</h2>

      {status === "loading" && <p>Loading...</p>}
      {status === "failed" && <p style={{ color: "red" }}>Error: {error}</p>}

      {status === "succeeded" && (
        <>
          <p className={styles.text}>"{text}"</p>

          <div className={styles.footer}>
            <button className={styles.button} onClick={handleNewQuote}>
              New Quote
            </button>
            <p className={styles.author}>- {author}</p>
          </div>
        </>
      )}
    </div>
  );
};

export default Quote;
