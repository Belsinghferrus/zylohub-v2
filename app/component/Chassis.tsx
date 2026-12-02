const ROWS = [
    "qwertyuiop".split(""),
    "asdfghjkl".split(""),
    "zxcvbnm".split(""),
  ];
  
  export default function Chassis({ pressed }: { pressed: string | null }) {
    return (
      <div className="hidden select-none md:block">
        <div className="flex flex-col items-center gap-1.5 rounded-b-md border border-t-0 border-[var(--line)] bg-[var(--carbon)] px-6 pb-4 pt-3">
          {ROWS.map((row, i) => (
            <div key={i} className="flex gap-1.5">
              {row.map((k) => (
                <span
                  key={k}
                  className={`grid h-6 w-6 place-items-center rounded-[4px] border text-[10px] uppercase transition-colors duration-75 ${
                    pressed === k
                      ? "border-[var(--cobalt)] bg-[var(--cobalt)] text-[var(--void)]"
                      : "border-[var(--line)] bg-[var(--smoke)] text-[var(--text-muted)]"
                  }`}
                >
                  {k}
                </span>
              ))}
            </div>
          ))}
          <div className="mt-1 flex gap-1.5">
            <span
              className={`h-6 rounded-[4px] border transition-colors duration-75 ${
                pressed === "space"
                  ? "border-[var(--cobalt)] bg-[var(--cobalt)]"
                  : "border-[var(--line)] bg-[var(--smoke)]"
              }`}
              style={{ width: 140 }}
            />
          </div>
        </div>
      </div>
    );
  }