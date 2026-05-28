import { BrowserRouter, Routes, Route } from "react-router-dom";

import Login from "./pages/Login";
import Home from "./pages/Home";
import GameMap from "./pages/GameMap";
import FCFSLab from "./game/labs/FCFSLab";
import MemoryLab from "./pages/MemoryLab";
import DiskLab from "./pages/DiskLab";
import CPULabMenu from "./game/labs/CPULabMenu";

import SJFLab from "./game/labs/SJFLab";
import PriorityLab from "./game/labs/PriorityLab";

import RRLab from "./game/labs/RRLab";

function App() {
  return (
    <BrowserRouter>
      <Routes>

  <Route path="/" element={<Login />} />

  <Route path="/home" element={<Home />} />

  <Route path="/map" element={<GameMap />} />

  <Route
    path="/cpu-lab"
    element={<CPULabMenu />}
  />

  <Route
  path="/cpu-lab/fcfs"
  element={<FCFSLab />}
/>

  <Route
    path="/cpu-lab/sjf"
    element={<SJFLab />}
  />

  <Route
  path="/cpu-lab/priority"
  element={<PriorityLab />}
/>
<Route
  path="/cpu-lab/rr"
  element={<RRLab />}
/>

  <Route
    path="/memory-lab"
    element={<MemoryLab />}
  />

  <Route
    path="/disk-lab"
    element={<DiskLab />}
  />

</Routes>
    </BrowserRouter>
  );
}

export default App;