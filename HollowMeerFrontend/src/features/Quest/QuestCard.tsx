import type { Quest } from "../../types/Quest";
import { useNavigate } from "react-router";
import { useAuth } from "../../auth/AuthContext";

type QuestCardProps = {
    quest: Quest;
    onDelete: (id: number) => void;
    onEdit: (quest: Quest) => void;
};

export function QuestCard({ quest, onDelete, onEdit }: QuestCardProps) {
    const navigate = useNavigate();
    const { user } = useAuth();

const isQuartermaster =
    user?.role?.toLowerCase() === "quartermaster";

    return (
        <div
            className="parchment"
            onClick={() => navigate(`/quests/${quest.id}`)}
            role="link"
            tabIndex={0}
            onKeyDown={(event) => {
                if (event.key === "Enter") {
                    navigate(`/quests/${quest.id}`);
                }
            }}
        >
            <h2>{quest.name}</h2>

            <p><strong>Host:</strong> {quest.host.username}</p>
            <p className="quest-description">
    <strong>Description:</strong>{" "}
    {quest.description.length > 25
        ? quest.description.slice(0, 25) + "..."
        : quest.description}
</p>
            <p><strong>Village:</strong> {quest.village}</p>

            <p>
                <strong>Beasts:</strong>{" "}
                {(quest.beasts ?? []).map((beast) => (
                    <span key={beast.id}>{beast.name} </span>
                ))}
            </p>

            <p><strong>Departure:</strong> {new Date(quest.departureDate).toLocaleDateString()}</p>
            <p><strong>Duration:</strong> {quest.date} days</p>
            <p><strong>Party size:</strong> {quest.partySize}</p>
            <p><strong>Reward:</strong> {quest.reward}<img src="../public/textures/ducat.avif" className="ducat"></img></p>
            <p><strong>Status:</strong> {quest.isCanceled ? "Cancelled" : "Active"}</p>

           {isQuartermaster && (
    <>
        <button
            className="edit-button"
            onClick={(event) => {
                event.stopPropagation();
                onEdit(quest);
            }}
        >
            Edit
        </button>

        <button
            className="delete-button"
            onClick={(event) => {
                event.stopPropagation();
                onDelete(quest.id);
            }}
        >
            Delete
        </button>
    </>
)}
        </div>
    );
}
