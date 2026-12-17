import { useState } from "react";
import { useFetch } from "../../hooks/useFetch";
import * as weaponConditionsApi from "../../api/weaponConditions";
import type { Loan } from "../../types/Loan";
import type { ReturnLoanData } from "../../api/loans";
import { useAllLoans, type LoanFilter } from "./useAllLoans";
import ReturnLoanModal from "./ReturnLoanModal";
import LoanTable from "./LoanTable";

export default function AllLoansPage() {
    const {
        loans, 
        loading, 
        error,
        saving, 
        saveError, 
        search, 
        setSearch, 
        filter, 
        setFilter,
        returnWeapon 
    } = useAllLoans();
    const {
        data: conditions
    } = useFetch(() => weaponConditionsApi.getAll(), []);
    const [returning, setReturning] = useState<Loan | null>(null);

    async function handleReturn(data: ReturnLoanData) {
        if (!returning) return false;
        const ok = await returnWeapon(returning.id, data);
        if (ok) setReturning(null);
        return ok;
    }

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
            <h2>All loans</h2>
            <div className="armoury-filters">
                <input
                    type="search"
                    className="item-form"
                    placeholder="Search adventurer or weapon..."
                    value={search}
                    onChange={e => setSearch(e.target.value)}
                />
                <select className="item-form" value={filter} onChange={e => setFilter(e.target.value as LoanFilter)}>
                    <option value="open">Open</option>
                    <option value="late">Late</option>
                    <option value="returned">Returned</option>
                    <option value="all">All</option>
                </select>
            </div>
            {error && <p className="form-error">{error}</p>}
            {loading ? (
                <p>Loading...</p>
            ) : loans.length === 0 ? (
                <p>No loans match this filter.</p>
            ) : (
                <LoanTable loans={loans} onReturn={setReturning} />
            )}
        </div>
    );
}