import { useNavigate } from "react-router";
import type { Loan } from "../../types/Loan";

type LoanRowProps = {
    data: Loan;
    onReturn?: (loan: Loan) => void;
};

function LoanRow({ data, onReturn }: LoanRowProps) {
    const navigate = useNavigate();
    const {
        weapon,
        user,
        startDate, 
        returnedDate, 
        isLate
    } = data;

    return (
        <tr className={`row ${isLate ? "late" : ""}`} onClick={() => navigate(`/armoury/${weapon.id}`)}>
            <td>{weapon.name}</td>
            <td>{user.username}</td>
            <td>{startDate}</td>
            <td>{returnedDate ?? (isLate ? "Late!" : "Open")}</td>
            {onReturn && (
                <td>
                    {returnedDate === null && (
                        <button
                            className="btn"
                            onClick={e => {
                                e.stopPropagation();
                                onReturn(data);
                            }}
                        >
                            Return
                        </button>
                    )}
                </td>
            )}
        </tr>
    );
}

export default LoanRow;