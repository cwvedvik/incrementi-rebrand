export type RecordSheet = {
  id: string;
  kicker: string;
  rows: readonly { value: string; label: string; emphasis?: boolean }[];
  note?: string;
};

export default function CaseRecord({
  sheets,
  active,
  label,
  span,
}: {
  sheets: readonly RecordSheet[];
  active: number;
  label: string;
  span: string;
}) {
  const visible = sheets.slice(0, Math.max(0, active) + 1);
  return (
    <div className="case-record" aria-hidden="true">
      <p className="case-record-label">
        <span>{label}</span>
        <span>{span}</span>
      </p>
      {visible.map((sheet, index) => {
        const latest = index === active;
        return (
          <article
            key={sheet.id}
            className="case-sheet"
            data-latest={latest ? "true" : "false"}
          >
            <p className="case-sheet-kicker">{sheet.kicker}</p>
            <ul>
              {sheet.rows.map((row) => (
                <li key={row.label} data-emphasis={row.emphasis ? "true" : "false"}>
                  <strong>{row.value}</strong>
                  <span>{row.label}</span>
                </li>
              ))}
            </ul>
            {sheet.note ? <p className="case-sheet-note">{sheet.note}</p> : null}
          </article>
        );
      })}
    </div>
  );
}
