
import { useEffect, useState, type FormEvent } from "react";
import type { Quest } from "../../types/Quest";
import type { Beast } from "../../types/Beast";
import * as BeastsApi from "../../api/beasts";

type QuestFormProps = {
    editingQuest: Quest | null;
    onAdd: (
        name: string,
        hostId: number,
        description: string,
        village: string,
        beastIds: number[],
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

    const [beasts, setBeasts] = useState<Beast[]>([]);
    const [loadingBeasts, setLoadingBeasts] = useState(true);
    const [beastError, setBeastError] = useState<string | null>(null);

    const [name, setName] = useState(editingQuest?.name ?? "");
    const [hostId, setHostId] = useState(editingQuest?.host.id ?? 0);
    const [description, setDescription] = useState(editingQuest?.description ?? "");
    const [village, setVillage] = useState(editingQuest?.village ?? "");

    const [selectedBeastIds, setSelectedBeastIds] = useState<number[]>(
        editingQuest?.beasts.map(beast => beast.id) ?? []
    );

    const [departureDate, setDepartureDate] = useState(
        editingQuest?.departureDate.slice(0, 10) ?? ""
    );
    const [date, setDate] = useState(editingQuest?.date ?? 1);
    const [partySize, setPartySize] = useState(editingQuest?.partySize ?? 1);
    const [reward, setReward] = useState(editingQuest?.reward ?? 0);
    const [isCanceled, setIsCanceled] = useState(editingQuest?.isCanceled ?? false);

    useEffect(() => {
        async function loadBeasts() {
            try {
                const result = await BeastsApi.getAll();
                setBeasts(result);
            } catch (error) {
                setBeastError(
                    error instanceof Error
                        ? error.message
                        : "Could not load beasts."
                );
            } finally {
                setLoadingBeasts(false);
            }
        }

        loadBeasts();
    }, []);

    function handleBeastChange(event: React.ChangeEvent<HTMLSelectElement>) {
        const ids = Array.from(
            event.target.selectedOptions,
            option => Number(option.value)
        );

        setSelectedBeastIds(ids);
    }

    function handleSubmit(event: FormEvent) {
        event.preventDefault();

        if (
            !name.trim() ||
            hostId <= 0 ||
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
           if (editingQuest) {
    onUpdate({
        ...editingQuest,
        name,
        host: {
            ...editingQuest.host,
            id: hostId
        },
        description,
        village,
        beasts: beasts.filter(beast =>
            selectedBeastIds.includes(beast.id)
        ),
        departureDate,
        date,
        partySize,
        reward,
        isCanceled
    });
}
        } else {
            onAdd(
                name,
                hostId,
                description,
                village,
                selectedBeastIds,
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
                type="text"
                value={name}
                onChange={e => setName(e.target.value)}
                placeholder="Quest name"
                required
            />

            <label>Host ID</label>
          <input
              type="number"
              min="1"
              value={hostId || ""}
              onChange={e => setHostId(Number(e.target.value))}
              placeholder="Enter host ID"
              required
          />

            <label>Description</label>
            <input
                type="text"
                value={description}
                onChange={e => setDescription(e.target.value)}
                placeholder="Description"
                required
            />

            <label>Village</label>
            <input
                type="text"
                value={village}
                onChange={e => setVillage(e.target.value)}
                placeholder="Village"
                required
            />

            <label>Beasts</label>

            {loadingBeasts ? (
                <p>Loading beasts...</p>
            ) : beastError ? (
                <p className="error">{beastError}</p>
            ) : (
                <>
                    <select
                        multiple
                        value={selectedBeastIds.map(String)}
                        onChange={handleBeastChange}
                        size={Math.min(Math.max(beasts.length, 3), 8)}
                    >
                        {beasts.map(beast => (
                            <option key={beast.id} value={beast.id}>
                                {beast.name}
                            </option>
                        ))}
                    </select>

                    <small>
                        Hold Ctrl (Windows) or Cmd (Mac) to select multiple beasts.
                    </small>
                </>
            )}

            <label>Departure date</label>
            <input
                type="date"
                value={departureDate}
                onChange={e => setDepartureDate(e.target.value)}
                required
            />

            <label>Expected days</label>
            <input
                type="number"
                min="1"
                value={date}
                onChange={e => setDate(Number(e.target.value))}
                required
            />

            <label>Party size</label>
            <input
                type="number"
                min="1"
                value={partySize}
                onChange={e => setPartySize(Number(e.target.value))}
                required
            />

            <label>Reward</label>
            <input
                type="number"
                min="0"
                value={reward}
                onChange={e => setReward(Number(e.target.value))}
                required
            />
            {editingQuest && (
    <>
        <label>
            <input
                type="checkbox"
                checked={isCanceled}
                onChange={e => setIsCanceled(e.target.checked)}
            />
            Cancelled quest
        </label>
    </>
)}
            


            <button type="submit" disabled={loadingBeasts || !!beastError}>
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
