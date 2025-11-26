import { timeformatTime } from "@/lib/time";
import { Clock } from "lucide-react";
import { useEffect, useState } from "react";

const CountDown = ({ target }: { target: Date }) => {
    const [timeLeft, setTimeLeft] = useState(0);

    useEffect(() => {
        if (!target) return;

        const endedAtEpoch =
            typeof target === "number"
                ? target
                : Math.floor(new Date(target).getTime() / 1000);

        const updateTimeLeft = () => {
            const now = Math.floor(Date.now() / 1000);
            const diff = Math.max(0, endedAtEpoch - now);
            setTimeLeft(diff);
            if (diff === 0) {
                // handleSubmit();  
            }
        };

        updateTimeLeft();
        const timer = setInterval(updateTimeLeft, 1000);

        return () => clearInterval(timer);
    }, [target]);

    return (
        <div className="flex items-center gap-2 text-lg font-semibold">
            <Clock className="h-5 w-5 text-gray-600" />
            <span
                className={
                    timeLeft < 300 ? "text-red-500" : "text-gray-700"
                }
            >
                {timeformatTime(timeLeft)}
            </span>
        </div>
    )
}

export default CountDown
