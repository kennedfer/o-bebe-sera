"use client"

import { createContext, useContext } from "react"

export type Infos = {
    femaleLabel: string;
    maleLabel: string;
    id: number;
    momsName: string
}

const InfoContext = createContext<Infos | null>(null);

export const InfoProvider = ({children, infos} : {children:any, infos:Infos}) => {
    return (<InfoContext.Provider value={infos}>
        {children}
    </InfoContext.Provider>)
}

export function useInfos() {
    const ctx = useContext(InfoContext);
    if (!ctx) {
      throw new Error("useInfos deve ser usado dentro de um InfoProvider");
    }
    return ctx;
  }