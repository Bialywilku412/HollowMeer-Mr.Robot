
import { useState } from "react";
import "./QuestPage.css";
import type { Quest } from "../../types/Quest";
import { QuestList } from "./QuestList";
import { QuestForm } from "./QuestForm";
import * as QuestsApi from "../../api/quests";
import { useFetch } from "../../hooks/useFetch";

export function QuestPage() {

    const {
        data: quests,
        loading,
        error,
        setData: setQuests,
    } = useFetch(QuestsApi.GetAll, []);

    const [editingQuest, setEditingQuest] = useState<Quest | null>(null);
    const [saveError, setSaveError] = useState<string | null>(null);

    async function onAdd(
        name: string,
        host: string,
        description: string,
        village: string,
        departureDate: string,
        date: number,
        partySize: number,
        reward: number
    ) {
        try {
            const created = await QuestsApi.create({
                name,
                host,
                description,
                village,
                beasts: [],
                departureDate,
                date,
                partySize,
                reward,
                isCanceled: false
            });

            setQuests([...(quests ?? []), created]);
            setSaveError(null);

        } catch (err) {
            setSaveError(
                err instanceof Error ? err.message : "Could not save quest."
            );
        }
    }

    async function onUpdate(updated: Quest) {
        try {
            const saved = await QuestsApi.update(updated.id, {
                name: updated.name,
                host: updated.host.username,
                description: updated.description,
                village: updated.village,
                beasts: updated.beasts,
                departureDate: updated.departureDate,
                date: updated.date,
                partySize: updated.partySize,
                reward: updated.reward,
                isCanceled: updated.isCanceled
            });

            setQuests((quests ?? []).map((q) =>
                q.id === saved.id ? saved : q
            ));

            setEditingQuest(null);
            setSaveError(null);

        } catch (err) {
            setSaveError(
                err instanceof Error ? err.message : "Could not update quest."
            );
        }
    }

    function startEditing(quest: Quest) {
        setEditingQuest(quest);
    }

    function onCancel() {
        setEditingQuest(null);
    }

    async function deleteQuest(id: number) {
        try {
            await QuestsApi.remove(id);

            setQuests((quests ?? []).filter((q) => q.id !== id));
            setSaveError(null);

        } catch (err) {
            setSaveError(
                err instanceof Error ? err.message : "Could not delete quest."
            );
        }
    }

    if (loading) {
        return <p>Loading quests...</p>;
    }

    if (error) {
        return <p>{error}</p>;
    }
console.log("Quests:", quests);
console.log("Loading:", loading);
console.log("Error:", error);
console.log("Save error:", saveError);
    return (
        <main>
            <h1>Quest Page</h1>
            <p>Welcome to the Quest Page!</p>

            {saveError && <p className="error">{saveError}</p>}

            <QuestList
                quests={quests ?? []}
                onEdit={startEditing}
                onDelete={deleteQuest}
            />

            <QuestForm
                key={editingQuest?.id ?? "new"}
                editingQuest={editingQuest}
                onAdd={onAdd}
                onUpdate={onUpdate}
                onCancel={onCancel}
            />
        </main>
    );
}

export default QuestPage;
