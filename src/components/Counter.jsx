import { useState } from "react";

function Counter() {
  const [count, setCount] = useState(0);

  const increase = () => setCount((prev) => prev + 1);
  const decrease = () => setCount((prev) => (prev > 0 ? prev - 1 : 0));
  const reset = () => setCount(0);

  return (
    <div className="counter-box text-center p-3 border rounded shadow-sm bg-white">
      <div className="text-muted small mb-2">หนังสือที่สนใจ</div>
      <div className="d-flex align-items-center justify-content-center gap-3">
        <button
          className="btn btn-outline-danger fw-bold"
          onClick={decrease}
          aria-label="ลดจำนวน"
        >
          −
        </button>
        <span className="fs-3 fw-bold" style={{ minWidth: "2.5rem" }}>
          {count}
        </span>
        <button
          className="btn btn-outline-success fw-bold"
          onClick={increase}
          aria-label="เพิ่มจำนวน"
        >
          +
        </button>
      </div>
      <button
        className="btn btn-sm btn-link text-secondary mt-2"
        onClick={reset}
      >
        รีเซ็ต
      </button>
    </div>
  );
}

export default Counter;
