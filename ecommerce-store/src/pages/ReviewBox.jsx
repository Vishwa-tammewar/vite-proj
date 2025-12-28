import { useState } from "react";

export default function ReviewBox() {
  const [reviews, setReviews] = useState([]);
  const [input, setInput] = useState("");

  const handleAddReview = () => {
    if (input.trim() === "") return;
    setReviews([...reviews, input]);
    setInput("");
  };

  return (
    <div style={{ border: "1px solid gray", padding: "10px", marginTop: "20px" }}>
      <h3>Customer Reviews</h3>
      <input
        type="text"
        value={input}
        placeholder="Write a review..."
        onChange={(e) => setInput(e.target.value)}
        style={{ width: "70%", padding: "5px" }}
      />
      <button onClick={handleAddReview} style={{ marginLeft: "10px" }}>
        Add Review
      </button>

      <ul>
        {reviews.map((rev, index) => (
          <li key={index} style={{ marginTop: "5px" }}>{rev}</li>
        ))}
      </ul>
    </div>
  );
}