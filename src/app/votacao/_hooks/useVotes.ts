'use client'

import { getCount, sendVote } from "@/app/actions/votes";
import { Vote, VotesCount } from "@/types/types";
import { useEffect, useState } from "react";

const GENDER_INDEX = {
    "MALE": 0,
    "FEMALE": 1
}

export function useVotesCount() {
    const [votesCount, setVotesCount] = useState<VotesCount | null>(null);
    const [isLoading, setIsLoading] = useState(false);
    const [isVoting, setIsVoting] = useState(false);
    const [error, setError] = useState<string | null>(null);

    async function fetchVotesCount() {
        try {
            const counts = await getCount();
            setVotesCount(counts)

            setError(null);
        } catch (error) {
            setError("Erro ao buscar os votos")
            throw error;
        }
    }

    async function initCount() {
        setIsLoading(true);

        try {
            await fetchVotesCount();
            setError(null);
        }catch(error){
            console.log(error)
            setError("Erro ao buscar os votos");
        } 
        finally {
            setIsLoading(false);
        }
    }

    const handleVote = async (vote: Vote) => {
        if (votesCount == null || vote.gender == null || isVoting){
            throw new Error("eita");
        }

        setIsVoting(true);

        const option = GENDER_INDEX[vote.gender];

        const newVotesCount = [...votesCount] as VotesCount;
        newVotesCount[option] += 1;
        setVotesCount(newVotesCount);

        try {
            await sendVote(vote);
        } catch (err) {
            await fetchVotesCount();
            throw err;
        }finally{
            setIsVoting(false);
        }
    };

    useEffect(() => {
        initCount();
    }, []);

    return { votesCount, isLoading, isVoting, handleVote, error, refetch: fetchVotesCount }
}