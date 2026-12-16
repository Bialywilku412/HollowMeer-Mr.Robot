import { useRef, useState } from "react";
import type { Loan } from "../../types/Loan";
import type { WeaponCondition } from "../../types/WeaponCondition";
import type { ReturnLoanData } from "../../api/loans";

type ReturnLoanModalProps = {
    loan: Loan | null;
    conditions: WeaponCondition[];
    onReturn: (data: ReturnLoanData) => Promise<boolean>;
    onClose: () => void;
    saving: boolean;
    error: string | null;
};

export default function ReturnLoanModal({ loan, conditions, onReturn, onClose, saving, error }: ReturnLoanModalProps) {
    const modalRef = useRef<HTMLDivElement>(null);
    const [conditionId, setConditionId] = useState(0);
    const [note, setNote] = useState("");

    if (!loan) return null;

    async function handleSubmit(e: React.FormEvent) {
        e.preventDefault();
        const ok = await onReturn({ weaponConditionId: conditionId, note });
        if (ok) {
            setConditionId(0);
            setNote("");
        }
    }

    return (
        <div className="weapon-modal-window" onClick={(e) => {
            if (modalRef.current?.contains(e.target as Node)) return;
            onClose();
        }}>
            <div className="weapon-modal parchment" ref={modalRef}>
                <h1>Return {loan.weapon.name}</h1>
                {error && <p className="form-error">{error}</p>}
                <form className="add-form" onSubmit={handleSubmit}>
                    <label>
                        Condition
                        <select
                            className="item-form"
                            value={conditionId}
                            onChange={e => setConditionId(Number(e.target.value))}
                            required
                        >
                            <option value={0} disabled>Choose a condition</option>
                            {conditions.map(c => (
                                <option key={c.id} value={c.id}>{c.name}</option>
                            ))}
                        </select>
                    </label>
                    <label>
                        Note
                        <textarea
                            className="item-form"
                            value={note}
                            onChange={e => setNote(e.target.value)}
                            minLength={3}
                            maxLength={500}
                            required
                        />
                    </label>
                    <button className="btn" type="submit" disabled={saving}>
                        {saving ? "Returning..." : "Return"}
                    </button>
                </form>
                <button className="btn btn--ghost" onClick={onClose}>close</button>
            </div>
        </div>
    );
}