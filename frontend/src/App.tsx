import Navbar from "./components/Navbar";
import Projects from "./components/projects";
import "./index.css";

export function App() {
  return <div>
    <div className="h-screen w-screen">
      <Navbar />
      <Projects />
    </div>
  </div> }
export default App;
