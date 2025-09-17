"use client";

import { Button } from "@/components/Button";
import { useInfos } from "@/providers/InfoProvider";
import { Gender, Vote } from "@/types/types";
import { memo, useRef, useState } from "react";
import { VoteDialog } from "../_components/VoteDialog";

export const VotingButtons = memo(({onVote, disabled}:{onVote: Function, disabled:boolean}) => {
    const { maleLabel, femaleLabel } = useInfos();

    const [gender, setGender] = useState<Gender | "">("");

    const dialogRef = useRef<HTMLDialogElement>(null);

    const handleClose = () => dialogRef.current?.close();
    const handleOpen = () => dialogRef.current?.showModal();

    async function handleGender(gender: Gender) {
        setGender(gender);
        handleOpen();
    }

    function handleSubmit(vote: Vote){
        if(gender == "") return;
        
        onVote(vote);

        setGender("");
        handleClose();
    }


    return (
        <div className="flex w-full md:w-auto flex-col gap-3 md:gap-5 items-center md:flex-row">
            <Button 
                disabled={disabled}
                className="bg-blue-300 md:w-auto w-full outline-blue-300"
                onClick={() => handleGender("MALE")}
                content={maleLabel}
            />
            <span className="text-gray-500 text-xl">ou</span>
            <Button 
                disabled={disabled}
                className="bg-red-300 md:w-auto w-full outline-red-300"
                onClick={() => handleGender("FEMALE")}
                content={femaleLabel}
            />

            <VoteDialog ref={dialogRef} onSubmit={handleSubmit} gender={gender}/>

        </div>
    );
});

