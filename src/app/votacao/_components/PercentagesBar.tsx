import { useInfos } from "@/providers/InfoProvider";
import { VotesCount } from "@/types/types";
import { memo, useEffect, useState } from "react";

export type PercentageBarProps = { count: VotesCount }

export const PercentageBar = memo(({ count }: PercentageBarProps) => {
  const { maleLabel, femaleLabel } = useInfos();
  const [percentages, setPercentages] = useState<[number, number]>([50, 50]);

  useEffect(() => {
    const allVotesCount = count[0] + count[1];

    let malePercents = 0;
    let femalePercents = 0;

    if (allVotesCount > 0) {
      malePercents = Math.trunc((count[0] / allVotesCount) * 100);
      femalePercents = 100 - malePercents;
    }

    setPercentages([malePercents, femalePercents]);
  }, [count]);

  return (
    <div className="w-full flex flex-col gap-2 text-black transition-all sm:flex-row sm:items-center sm:gap-3">
      <div className="flex justify-between text-sm sm:w-auto sm:gap-2 sm:items-center">
        <span className="whitespace-nowrap">{maleLabel}</span>
        <span className="text-gray-500">{percentages[0]}%</span>
      </div>

      <div
        className="relative h-3 w-full rounded-full overflow-hidden"
        style={{
          background: `linear-gradient(to right, #93c5fd ${percentages[0]}%, #fca5a5 ${percentages[0]}%)`,
        }}
      >
        <div
          className="absolute h-3 w-1 bg-[#49363d] -translate-x-1/2 top-0 transition-all"
          style={{ left: `${percentages[0]}%` }}
          id="tracker"
        />
      </div>

      <div className="flex justify-between text-sm sm:w-auto sm:gap-2 sm:items-center">
        <span className="text-gray-500">{percentages[1]}%</span>
        <span className="whitespace-nowrap">{femaleLabel}</span>
      </div>
    </div>
  );
});

export const PercentageBarSkeleton = memo(() =>
(
  <div className="w-full flex flex-col gap-2 sm:flex-row sm:items-center sm:gap-3 animate-pulse">
    <div className="flex justify-between text-sm sm:w-auto sm:gap-2 sm:items-center">
      <span className="h-4 w-20 bg-gray-300 rounded"></span>
      <span className="h-4 w-6 bg-gray-300 rounded"></span>
    </div>

    <div className="relative h-3 w-full rounded-full overflow-hidden bg-gray-200">
      <div className="absolute h-3 w-1 bg-gray-400 top-0 -translate-x-1/2" style={{ left: "50%" }} />
    </div>

    <div className="flex justify-between text-sm sm:w-auto sm:gap-2 sm:items-center">
      <span className="h-4 w-6 bg-gray-300 rounded"></span>
      <span className="h-4 w-20 bg-gray-300 rounded"></span>
    </div>
  </div>
));