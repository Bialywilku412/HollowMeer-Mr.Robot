
import { useState, type FormEvent } from "react";
import type { Quest } from "../../types/Quest";

type QuestFormProps = {
    editingQuest: Quest | null;
    onAdd: (
        name: string,
        host: string,
        description: string,
        village: string,
        departureDate: string,
        date: number,
        partySize: number,
        reward: number
    ) => void;
    onUpdate: (quest: Quest) => void;
    onCancel: () => void;
};

export function QuestForm({
    editingQuest,
    onAdd,
    onUpdate,
    onCancel
}: QuestFormProps) {

    const [name, setName] = useState(editingQuest?.name ?? "");
    const [host, setHost] = useState(editingQuest?.host.username ?? "");
    const [description, setDescription] = useState(editingQuest?.description ?? "");
    const [village, setVillage] = useState(editingQuest?.village ?? "");
    const [departureDate, setDepartureDate] = useState(editingQuest?.departureDate ?? "");
    const [date, setDate] = useState(editingQuest?.date ?? 0);
    const [partySize, setPartySize] = useState(editingQuest?.partySize ?? 1);
    const [reward, setReward] = useState(editingQuest?.reward ?? 0);

    function handleSubmit(event: FormEvent) {
        event.preventDefault();

        if (
            !name.trim() ||
            !host.trim() ||
            !description.trim() ||
            !village.trim() ||
            !departureDate ||
            date <= 0 ||
            partySize <= 0 ||
            reward < 0
        ) {
            return;
        }

        if (editingQuest) {
            onUpdate({
                ...editingQuest,
                name,
                description,
                village,
                departureDate,
                date,
                partySize,
                reward
            });
        } else {
            onAdd(
                name,
                host,
                description,
                village,
                departureDate,
                date,
                partySize,
                reward
            );
        }
    }

    return (
        <form onSubmit={handleSubmit} className="parchment">

            <h2>{editingQuest ? "Edit Quest" : "Add Quest"}</h2>

            <label>Name</label>
            <input
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Quest name"
                required
            />

            <label>Host username</label>
            <input
                value={host}
                onChange={(e) => setHost(e.target.value)}
                placeholder="Host"
                disabled={!!editingQuest}
                required
            />

            <label>Description</label>
            <input
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Description"
                required
            />

            <label>Village</label>
            <input
                value={village}
                onChange={(e) => setVillage(e.target.value)}
                placeholder="Village"
                required
            />

            <label>Departure date</label>
            <input
                type="date"
                value={departureDate}
                onChange={(e) => setDepartureDate(e.target.value)}
                required
            />

            <label>Expected days</label>
            <input
                type="number"
                min="1"
                value={date}
                onChange={(e) => setDate(Number(e.target.value))}
                required
            />

            <label>Party size</label>
            <input
                type="number"
                min="1"
                value={partySize}
                onChange={(e) => setPartySize(Number(e.target.value))}
                required
            />

            <label>Reward</label>
            <input
                type="number"
                min="0"
                value={reward}
                onChange={(e) => setReward(Number(e.target.value))}
                required
            />

            <button type="submit">
                {editingQuest ? "Save" : "Add"}
            </button>

            {editingQuest && (
                <button type="button" onClick={onCancel}>
                    Cancel
                </button>
            )}

        </form>
    );
}
