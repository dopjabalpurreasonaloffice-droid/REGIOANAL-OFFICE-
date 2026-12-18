import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import Home from './pages/Home.tsx';
import LoginPage from './pages/LoginPage.tsx';
import CandidateDashboard from './pages/candidate/Dashboard.tsx';
import ApplicationFormView from './pages/candidate/ApplicationFormView.tsx';
import CandidateAdmin from './pages/admin/CandidateAdmin.tsx';
import SiteAdmin from './pages/site-admin/SiteAdmin.tsx';
import VacantPosts from './pages/VacantPosts.tsx';
import Annexures from './pages/Annexures.tsx';
import Helpdesk from './pages/Helpdesk.tsx';
import Notifications from './pages/Notifications.tsx';
import Results from './pages/Results.tsx';
import './index.css';

const router = createBrowserRouter([
  { path: '/', element: <Home /> },
  { path: '/results', element: <Results /> },
  { path: '/vacant-posts', element: <VacantPosts /> },
  { path: '/annexures', element: <Annexures /> },
  { path: '/helpdesk', element: <Helpdesk /> },
  { path: '/notifications', element: <Notifications /> },
  { path: '/notifications/:subCategory', element: <Notifications /> },
  { path: '/:type/login', element: <LoginPage /> },
  { path: '/apply-online', element: <LoginPage /> }, // Default to candidate login for apply-online
  { path: '/candidate/dashboard', element: <CandidateDashboard /> },
  { path: '/candidate/application-view', element: <ApplicationFormView /> },
  { path: '/admin/dashboard', element: <CandidateAdmin /> },
  { path: '/site-admin/dashboard', element: <SiteAdmin /> },
]);

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
);
