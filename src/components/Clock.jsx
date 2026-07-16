import { useEffect, useState } from "react";

function Clock() {
  const [now, setNow] = useState(new Date());

  useEffect(() => {
    const timerId = setInterval(() => {
      setNow(new Date());
    }, 1000);

    // เคลียร์ timer ตอน component unmount กัน memory leak
    return () => clearInterval(timerId);
  }, []);

  const timeString = now.toLocaleTimeString("th-TH", { hour12: false });
  const dateString = now.toLocaleDateString("th-TH", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  return (
    <div className="clock-box text-center p-3 border rounded shadow-sm bg-white">
      <div className="text-muted small mb-1">{dateString}</div>
      <div className="fs-3 fw-bold text-primary">{timeString}</div>
    </div>
  );
}

export default Clock;
