
import { Vote } from "@/types/types";
import { prisma } from "./prisma";

export async function getConfig() {
    const config = await prisma.config.findFirst(
        {
            orderBy: {
                id: 'asc',
            }
        }
    )

    return config;
}

export async function saveVote(vote: Vote) {
    return await prisma.vote.create({
        data: vote
    });
}

export async function getVotesCount() {
    return await Promise.all([
        prisma.vote.count({
            where: {
                gender: "MALE"
            }
        }),

        prisma.vote.count({
            where: {
                gender:"FEMALE"
            }
        })
    ]);
}