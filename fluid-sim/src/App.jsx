import { BrowserRouter, Routes, Route } from 'react-router';

import HomePage from './pages/HomePage.jsx';
import SimulationPage from './pages/SimulationPage.jsx';

import './App.css';

function App(){
  return(
    <BrowserRouter>
      <Routes>
          <Route path="/" element={<SimulationPage />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;