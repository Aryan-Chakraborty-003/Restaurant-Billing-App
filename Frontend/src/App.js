import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

import LandingPage from './components/LandingPage';
import StaffUI from './components/StaffUI';
import AdminLogin from './components/AdminLogin';
import AdminPanel from './components/AdminPanel';
import PrintableBill from './components/PrintableBill';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/staff" element={<StaffUI />} />
        <Route path="/admin-login" element={<AdminLogin />} />
        <Route path="/admin-panel" element={<AdminPanel />} />
        <Route path="/bill" element={<PrintableBill />} />
      </Routes>
    </Router>
  );
}

export default App;
