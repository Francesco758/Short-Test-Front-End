// src/pages/user/PersonalObservatory.jsx
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import DashboardObservatory from '../../components/common/DashboardObservatory';

/**
 * Global Observatory for Personal (individual) profiles. Reuses the same
 * DashboardObservatory component and the same global data endpoints as the
 * company/team and admin views; only the back target differs.
 */
export default function PersonalObservatory() {
  const [isLightTheme, setIsLightTheme] = useState(() => localStorage.getItem('observatoryTheme') === 'light');
  const toggleTheme = () => {
    setIsLightTheme(v => {
      const next = !v;
      localStorage.setItem('observatoryTheme', next ? 'light' : 'dark');
      return next;
    });
  };
  const navigate = useNavigate();

  return (
    <div className="h-screen w-screen overflow-hidden">
      <DashboardObservatory
        isLightTheme={isLightTheme}
        toggleTheme={toggleTheme}
        apiBasePath="/api/observatory"
        chatEndpoint="/api/observatory/query"
        onDashboardClick={() => { navigate('/test'); }}
        showSidebarToggle={false}
        pageTitle="OBSERVATORY"
      />
    </div>
  );
}