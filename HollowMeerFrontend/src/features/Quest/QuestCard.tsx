import type { Quest } from "../../types/Quest";

type QuestCardProps = {
    quest: Quest;
    onDelete: (id: number) => void;
    onEdit: (quest: Quest) => void;
};

export function QuestCard({ quest, onDelete, onEdit }: QuestCardProps) {
    return (
        <div className="parchment">
            <h2>{quest.name}</h2>

            <p><strong>Host:</strong> {quest.host.username}</p>
            <p><strong>Description:</strong> {quest.description}</p>
            <p><strong>Village:</strong> {quest.village}</p>
            <p>
            <strong>Beasts:</strong>{" "}
            {(quest.beasts ?? []).map((beast) => (
            <span key={beast.id}>{beast.name}</span>
                ))}
            </p>
            <p><strong>Departure:</strong> {quest.departureDate}</p>
            <p><strong>Duration:</strong> {quest.date} days</p>
            <p><strong>Party size:</strong> {quest.partySize}</p>
            <p><strong>Party size:</strong> {quest.reward}</p>
            <p><strong>Status:</strong> {quest.isCanceled ? "Cancelled" : "Active"}</p>

            <button
                className="edit-button"
                onClick={() => onEdit(quest)}
            >
                Edit
            </button>

            <button
                className="delete-button"
                onClick={() => onDelete(quest.id)}
            >
                Delete
            </button>
        </div>
    );
}