import { useFetch } from "../../hooks/useFetch";
import * as loansApi from "../../api/loans";
import LoanTable from "./LoanTable";

export default function LateLoansPage() {
    const {
        data: loans,
        loading,
        error } = useFetch(() => loansApi.getLate(), []);

    if (loading) return <p>Loading...</p>;

    if (error) return <p>{error}</p>;

    return (
        <div className="parchment">
            <h2>Late loans</h2>
            {!loans || loans.length === 0 ? (
                <p>Everything is back on time.</p>
            ) : (
                <LoanTable
                    loans={loans ?? []}
                />
            )}
        </div>
    );
}