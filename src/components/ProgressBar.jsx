import { useState, useEffect } from "react";
export default function ProgressBar({ timer }) {
  const [remainTime, setRemainTime] = useState(timer);

  useEffect(() => {
    const progressTimer = setInterval(() => {
      setRemainTime((prev) => prev - 10);
    }, 10);

    return () => {
      clearTimeout(progressTimer);
    };
  }, []);
  return <progress value={remainTime} max={timer}></progress>;
}
