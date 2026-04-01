"use client";
import { useEffect, useState } from "react";

const Countdown = () => {
    const targetDate = new Date("April 20, 2026 00:00:00").getTime();

  const [timeLeft, setTimeLeft] = useState(targetDate - new Date().getTime());

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(targetDate - new Date().getTime());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const days = Math.floor(timeLeft / (1000 * 60 * 60 * 24));
  const hours = Math.floor((timeLeft / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((timeLeft / (1000 * 60)) % 60);
  const seconds = Math.floor((timeLeft / 1000) % 60);
  return (
    <section className="text-center py-16 bg-gradient-to-r from-slate-100 to-slate-100">
    <h2 className="text-3xl font-bold mb-6">
      Conference Starts In
    </h2>

    <div className=" flex justify-center gap-6 text-2xl font-semibold">
      <div>{days} Days</div>
      <div>{hours} Hours</div>
      <div>{minutes} Minutes</div>
      <div>{seconds} Seconds</div>
    </div>
  </section>
  )
}
export default Countdown
