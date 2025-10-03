import { useState } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Header from "./Components/Header";
import Body from "./Components/Body";
import Dashlayout from "./Layout/Dashlayout";
import MainLayout from "./Layout/Mainlayout";
import Otherlayout from "./Layout/Otherlayout";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<MainLayout />} />
        <Route path="/Contact" element={<Dashlayout />} />
        <Route path="/About" element={<Otherlayout />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
