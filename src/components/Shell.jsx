import { useNavigate } from "react-router-dom";

export default function Shell({ children, kicker, backTo }) {
  const navigate = useNavigate();

  return (
    <div className="page">
      <div className="bg-wash" aria-hidden="true" />
      <main className="card">
        {backTo ? (
          <button className="back-link" type="button" onClick={() => navigate(backTo)}>
            Back
          </button>
        ) : null}
        {kicker ? <p className="kicker">{kicker}</p> : null}
        {children}
      </main>
    </div>
  );
}

export function PrimaryButton({ children, onClick, type = "button", disabled = false }) {
  return (
    <button className="btn" type={type} onClick={onClick} disabled={disabled}>
      {children}
    </button>
  );
}
