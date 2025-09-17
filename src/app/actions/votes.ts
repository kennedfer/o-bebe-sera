"use server"

import { getVotesCount, saveVote } from "@/libs/db"
import { Vote } from "@/types/types";

export async function getCount() {
    return await getVotesCount();
}

export async function sendVote(vote: Vote) {
    return await saveVote(vote);
}