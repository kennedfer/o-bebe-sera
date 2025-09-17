export type VotesCount = [number, number];

export type Gender =  
    "MALE" |
    "FEMALE"

export type Vote = {
    gender: Gender;
    details: string;
    name: string;
}