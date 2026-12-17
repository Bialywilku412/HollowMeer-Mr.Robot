import type { Quest } from "../../types/Quest";
import { useQuestForm } from "./useQuestForm";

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
    const {beasts, users, loadingBeasts, loadingUsers, beastError, userError,name, setName, hostId, setHostId, description, setDescription, village, setVillage, selectedBeastIds, handleBeastChange, departureDate, setDepartureDate, 
      date, setDate, partySize, setPartySize, reward, setReward, isCanceled, setIsCanceled,
        handleSubmit
    } = useQuestForm({ editingQuest, onAdd, onUpdate });

    return (
        <form className="parchment" onSubmit={handleSubmit}>
            <h2>{editingQuest ? "Edit Quest" : "Create Quest"}</h2>

            <label htmlFor="name" className="label">Quest name</label>
            <input id="name" type="text" value={name} onChange={event => setName(event.target.value)} required
            />
            <label htmlFor="hostId" className="label">Quest host</label>
            {loadingUsers ? (
                <p>Loading users...</p>
            ) : userError ? (
                <p>{userError}</p>
            ) : (
                <select className="select" id="hostId"  value={hostId} onChange={event => setHostId(Number(event.target.value))} required>
                    <option value={0}>Select a host</option>
                    {users.map(user => (
                        <option key={user.id} value={user.id}>
                            {user.username}
                        </option>
                    ))}
                </select>
            )}

            <label htmlFor="description" className="label">Description</label>
            <input  id="description" type="text" value={description} onChange={event => setDescription(event.target.value)} required
            />
            <label htmlFor="village" className="label">Village</label>
            <input id="village" type="text" value={village} onChange={event => setVillage(event.target.value)} required
            />

            <label htmlFor="beasts" className="label">Beasts</label>

            {loadingBeasts ? (
                <p>Loading beasts...</p>
            ) : beastError ? (
                <p>{beastError}</p>
            ) : (
                <select id="beasts" className="select" multiple value={selectedBeastIds.map(String)} onChange={handleBeastChange}>
                    {beasts.map(beast => (
                        <option key={beast.id} value={beast.id}>
                            {beast.name}
                        </option>
                    ))}
                </select>
            )}

            <label htmlFor="departureDate" className="label">Departure date</label>
            <input id="departureDate" type="date" value={departureDate} onChange={event => setDepartureDate(event.target.value)} required
            />

            <label htmlFor="date" className="label">Expected duration (days)</label>
            <input id="date" type="number" min="1" value={date} onChange={event => setDate(Number(event.target.value))} required
            />

            <label htmlFor="partySize" className="label">Party size</label>
            <input id="partySize" type="number"  min="1" value={partySize}  onChange={event => setPartySize(Number(event.target.value))}  required
            />

            <label htmlFor="reward" className="label">Reward</label>
            <input id="reward" type="number" min="0" value={reward} onChange={event => setReward(Number(event.target.value))} required
            />

            {editingQuest && (
                <label className="label">
                    <input type="checkbox" checked={isCanceled} onChange={event => setIsCanceled(event.target.checked) }/>Cancelled quest
                </label>
            )}

            <div className="form-buttons">
                <button type="submit">
                    {editingQuest ? "Save Changes" : "Create Quest"}
                </button>

                <button type="button" onClick={onCancel}>
                    Cancel
                </button>
            </div>
        </form>
    );
}
