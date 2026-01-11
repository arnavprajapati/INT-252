import { useState } from "react";

function TimerComponent() {
    const [seconds, setSeconds] = useState(0);
    let [timerId, setTimerId] = useState("")

    function startTimer() {
        setTimerId(setInterval(() => {
            setSeconds((prev) => prev + 1);
        }, 300))
    }

    function stopTimer() {
        console.log(timerId);
        clearInterval(timerId);
    }

    function resetTimer() {
        stopTimer();
        setSeconds(0);
    }

    return (
        <div>
            <h2>Timer</h2>
            <p>Seconds: {seconds}</p>

            <div className="flex gap-5">
                <p className="border border-black cursor-pointer px-5 py-3" onClick={startTimer}>Start</p>
                <p className="border border-black cursor-pointer px-5 py-3" onClick={stopTimer}>Stop</p>
                <p className="border border-black cursor-pointer px-5 py-3" onClick={resetTimer}>Reset</p>
            </div>
        </div>
    );
}

export default TimerComponent;