import StaticPanel from "./component/StaticPanel";
import Typewriter from "./component/Typewriter";


export default function Home() {
  return (
    <main className="relative overflow-hidden">
      <Typewriter />
      <StaticPanel />
    </main>
  );
}