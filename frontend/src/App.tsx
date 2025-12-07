import { useState } from 'react';
import './App.css'
import { Routes, Route, Navigate, BrowserRouter } from 'react-router-dom';
import LoginPage from './pages/LoginPage';
import DashboardPage from './pages/DashboardPage';

function App() {
  const [auth, setAuth] = useState(false);

  return (
    <BrowserRouter>
    <Routes>
      <Route path="/login" element={<LoginPage onLogin={()=>setAuth(true)} />} />
      <Route path="/dashboard" element={auth ? <DashboardPage onLogout={()=>setAuth(false)} /> : <Navigate to="/login" replace />}/>
      <Route path="*" element={<Navigate to={auth ? "/dashboard" : "/login"} replace />}/>
    </Routes>
    </BrowserRouter>
  )
}

export default App