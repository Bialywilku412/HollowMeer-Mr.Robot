import { Link } from "react-router";
import { useFetch } from "../../hooks/useFetch";
import * as loansApi from "../../api/loans";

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
                <table className="loan-history">
                    <thead>
                        <tr>
                            <th>Weapon</th>
                            <th>Adventurer</th>
                            <th>Since</th>
                        </tr>
                    </thead>
                    <tbody>
                        {loans.map(loan => (
                            <tr key={loan.id} className="late">
                                <td><Link to={`/armoury/${loan.weapon.id}`}>{loan.weapon.name}</Link></td>
                                <td>{loan.user.username}</td>
                                <td>{loan.startDate}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            )}
        </div>
    );
}