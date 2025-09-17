'use client'

import { Title } from "@/app/votacao/_components/Title";
import { VotingButtons } from "./_features/VotingButtons";
import { Icon } from "@/components/Icon";
import toast, { Toaster } from "react-hot-toast";
import { PercentageBar, PercentageBarSkeleton } from "./_components/PercentagesBar";
import { useVotesCount } from "./_hooks/useVotes";
import { Vote } from "@/types/types";
import { useCallback } from "react";
import { Button } from "@/components/Button";

const SEND_VOTE_SUCCESS_MESSAGE = "Voto salvo com sucesso :)"
const SEND_VOTE_ERROR_MESSAGE = "Não conseguimos salvar o seu voto. Tente novamente mais tarde"
const SEND_VOTE_LOADING_MESSAGE = "Enviando o seu voto, por favor aguarde..."

export default function Voting() {
    const { votesCount, isLoading, handleVote, isVoting, error, refetch } = useVotesCount();

    const sendVote = useCallback((vote: Vote) => {
        toast.promise(handleVote(vote), {
            loading: SEND_VOTE_LOADING_MESSAGE,
            success: SEND_VOTE_SUCCESS_MESSAGE,
            error: SEND_VOTE_ERROR_MESSAGE
        })
    }, [handleVote])

    const refetchVotes = async () => {
        toast.promise(
            refetch,{
                loading: "Tentando recuperar os votos...",
                success:"Votos recuperados com sucesso :)",
                error:"Não foi possivel recuperar os dados. Tente novamente mais tarde"
            }
        )
    }

    return (
        <div className="font-sans flex items-center justify-center min-h-screen bg-gradient-to-tr from-[#fde7ef] via-[#f8f6f2] to-[#e7f6fd] p-4">
            <Toaster position="bottom-center" />

            <div className="flex flex-col justify-center gap-6 items-center bg-white 
                            p-6 sm:p-10 md:p-12 
                            rounded-lg shadow-2xl shadow-gray-300 w-full max-w-2xl">

                <div className="text-red-200 shadow-xl rounded-full border-gray-200 border-dashed border-2 p-3 sm:p-4">
                    <Icon icon="heart" />
                </div>

                <Title />

                <VotingButtons disabled={isVoting} onVote={sendVote} />

                {error ? <div className="flex flex-col items-center gap-2">
                    <span className="text-red-400">{error}</span>
                    <Button content="Recarregar os dados" className="bg-gray-400 outline-gray-400" onClick={refetchVotes} />
                </div> : (isLoading || !votesCount) ? (
                    <PercentageBarSkeleton />
                ) : (
                    <PercentageBar count={votesCount} />
                )}
            </div>
        </div>
    );
}

