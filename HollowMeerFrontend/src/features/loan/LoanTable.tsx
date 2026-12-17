import type { Loan } from "../../types/Loan";
import LoanRow from "./LoanRow";

type LoanTableProps = {
    loans: Loan[];
    onReturn?: (loan: Loan) => void;
};

function LoanTable({ loans, onReturn }: LoanTableProps) {
    return (
        <table className="armoury">
            <thead>
                <tr>
                    <th>Weapon</th>
                    <th>Adventurer</th>
                    <th>Since</th>
                    <th>Returned</th>
                    {onReturn && <th></th>}
                </tr>
            </thead>
            <tbody>
                {loans.map(loan => (
                    <LoanRow key={loan.id} data={loan} onReturn={onReturn} />
                ))}
            </tbody>
        </table>
    );
}

export default LoanTable;