
import type { Beast } from "../types/Beast";
import type { Quest } from "../types/Quest";
import type { User } from "../types/User";
import { baseUrl, errorFromResponse } from "./http";

type QuestResponse = {
    id: number;
    name: string;
    host: User;
    description: string;
    village: string;
    beasts: Beast[];
    departureDate: string;
    date: number;
    partySize: number;
    reward: number;
    isCanceled: boolean;
};

export type QuestData = {
    name: string;
    host: string;
    description: string;
    village: string;
    beasts: Beast[];
    departureDate: string;
    date: number;
    partySize: number;
    reward: number;
    isCanceled: boolean;
};

function toRequestBody(data: QuestData) {
    return {
        name: data.name,
        host: data.host,
        description: data.description,
        village: data.village,
        beasts: data.beasts,
        departureDate: data.departureDate,
        date: data.date,
        partySize: data.partySize,
        reward: data.reward,
        isCanceled: data.isCanceled,
    };
}

function toQuest(response: QuestResponse): Quest {
    return {
        id: response.id,
        name: response.name,
        host: response.host,
        description: response.description,
        village: response.village,
        beasts: response.beasts,
        departureDate: response.departureDate,
        date: response.date,
        partySize: response.partySize,
        reward: response.reward,
        isCanceled: response.isCanceled,
    };
}

export async function GetAll(): Promise<Quest[]> {
    const response = await fetch(`${baseUrl}/api/quests`);

    if (!response.ok) {
        throw await errorFromResponse(response);
    }

    const quests = await response.json() as QuestResponse[];
    return quests.map(toQuest);
}

export async function GetById(id: number): Promise<Quest> {
    const response = await fetch(`${baseUrl}/api/quests/${id}`);

    if (!response.ok) {
        throw await errorFromResponse(response);
    }

    const quest = await response.json() as QuestResponse;
    return toQuest(quest);
}

export async function create(data: QuestData): Promise<Quest> {
    const response = await fetch(`${baseUrl}/api/quests`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(toRequestBody(data)),
    });

    if (!response.ok) {
        throw await errorFromResponse(response);
    }

    const raw = await response.json() as QuestResponse;
    return toQuest(raw);
}

export async function update(
    id: number,
    updated: QuestData
): Promise<Quest> {
    const response = await fetch(`${baseUrl}/api/quests/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(toRequestBody(updated)),
    });

    if (!response.ok) {
        throw await errorFromResponse(response);
    }

    const raw = await response.json() as QuestResponse;
    return toQuest(raw);
}

export async function remove(id: number): Promise<void> {
    const response = await fetch(`${baseUrl}/api/quests/${id}`, {
        method: "DELETE",
    });

    if (!response.ok) {
        throw await errorFromResponse(response);
    }
}
