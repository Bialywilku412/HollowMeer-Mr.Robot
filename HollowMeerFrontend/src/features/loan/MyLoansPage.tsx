import { useState } from "react";
import { Link } from "react-router";
import { useMyLoans } from "./useMyLoans";
import { useFetch } from "../../hooks/useFetch";
import * as conditionsApi from "../../api/weaponConditions";
import ReturnLoanModal from "./ReturnLoanModal";
import type { Loan } from "../../types/Loan";
import type { ReturnLoanData } from "../../api/loans";

export default function MyLoansPage() {
    const {
        openLoans,
        pastLoans, 
        loading, 
        error, 
        saving, 
        saveError, 
        returnWeapon 
    } = useMyLoans();

    const {
        data: conditions
    } = useFetch(() => conditionsApi.getAll(), []);

    const [returning, setReturning] = useState<Loan | null>(null);

    async function handleReturn(data: ReturnLoanData) {
        if (!returning) return false;

        const ok = await returnWeapon(returning.id, data);

        if (ok) setReturning(null);
        
        return ok;
    }

    if (loading) return <p>Loading...</p>;

    if (error) return <p>{error}</p>;

    return (
        <div className="parchment">
            <ReturnLoanModal
                loan={returning}
                conditions={conditions ?? []}
                onReturn={handleReturn}
                onClose={() => setReturning(null)}
                saving={saving}
                error={saveError}
            />

            <h2>My loans</h2>
            {openLoans.length === 0 ? (
                <p>You have nothing on loan.</p>
            ) : (
                <ul>
                    {openLoans.map(loan => (
                        <li key={loan.id} className={loan.isLate ? "late" : ""}>
                            <Link to={`/armoury/${loan.weapon.id}`}>{loan.weapon.name}</Link>
                            {" "}since {loan.startDate}
                            {loan.isLate && <strong> (late!)</strong>}
                            {" "}
                            <button className="btn" onClick={() => setReturning(loan)}>Return</button>
                        </li>
                    ))}
                </ul>
            )}

            <h3>History</h3>
            {pastLoans.length === 0 ? (
                <p>No returned loans yet.</p>
            ) : (
                <ul>
                    {pastLoans.map(loan => (
                        <li key={loan.id}>
                            {loan.weapon.name}: {loan.startDate} to {loan.returnedDate}
                            {loan.isLate && " (returned late)"}
                        </li>
                    ))}
                </ul>
            )}
        </div>
    );
}