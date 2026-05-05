import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import ActionCenter from "./pages/ActionCenter";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<ActionCenter />} />
      </Routes>
    </Router>
  );
}

export default App;