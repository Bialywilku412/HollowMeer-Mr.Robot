import type { Loan } from "../../types/Loan";
import LoanRow from "./LoanRow";

type LoanListProps = {
    loans: Loan[];
}

function LoanTable({ loans }: LoanListProps) {

    return (
        <table className="armoury">
            <thead>
                <tr>
                    <th>Weapon</th>
                    <th>Adventurer</th>
                    <th>Since</th>
                </tr>
            </thead>
            <tbody>
                {loans.map((data) => (
                <LoanRow
                        key={data.id}
                        data={data}
                    /> 
                ))}
            </tbody>
        </table>
    );
}

export default LoanTable;