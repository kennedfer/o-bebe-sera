import { useInfos } from "@/providers/InfoProvider";
import { memo } from "react";

export const Title = memo(() => {
  const {momsName} = useInfos();

  return (
    <h1 className="text-[#49363d] text-5xl text-center font-bold">
      Oque você acha que <br/> será o neném da <span className="bg-linear-to-r bg-clip-text text-transparent from-red-200 to-blue-200">{momsName}</span>?
    </h1>
  );
});
