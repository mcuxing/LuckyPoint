import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import HomePage from './pages/HomePage';
import WheelPage from './pages/WheelPage';
import DicePage from './pages/DicePage';
import CoinPage from './pages/CoinPage';
import { MobileSimulator } from './components/Common/MobileSimulator';

function App() {
  return (
    <Router>
      <MobileSimulator>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/wheel" element={<WheelPage />} />
          <Route path="/dice" element={<DicePage />} />
          <Route path="/coin" element={<CoinPage />} />
        </Routes>
      </MobileSimulator>
    </Router>
  );
}

export default App;
