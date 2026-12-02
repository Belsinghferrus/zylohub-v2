export default function Platen({ printing }: { printing: boolean }) {
    return (
      <div className={`platen ${printing ? "printing" : ""}`}>
        <div className="platen-roller" />
        <div className="platen-shadow" />
      </div>
    );
  }