"use server"

import {getConfig} from "@/libs/db"

export async function get() {
    try {
        return await getConfig();
    } catch (error) {
        console.log(error)
    }
}