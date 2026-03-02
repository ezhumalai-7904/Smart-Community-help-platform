import { createBrowserRouter } from 'react-router';
import { Landing } from './pages/Landing';
import { Auth } from './pages/Auth';
import { Dashboard } from './pages/Dashboard';
import { CreateRequest } from './pages/CreateRequest';
import { Profile } from './pages/Profile';
import { Notifications } from './pages/Notifications';
import { NotFound } from './pages/NotFound';
import { DashboardLayout } from './layouts/DashboardLayout';
import RequestDetails from "./pages/RequestDetails";


export const router = createBrowserRouter([
  {
    path: '/',
    Component: Landing,
  },
  {
    path: '/auth',
    Component: Auth,
  },
  {
    path: '/',
    Component: DashboardLayout,
    children: [
      {
        path: 'dashboard',
        Component: Dashboard,
      },
      {
        path: 'create-request',
        Component: CreateRequest,
      },
      {
        path: 'profile',
        Component: Profile,
      },
      {
        path: 'notifications',
        Component: Notifications,
      },
      {
        path: "/request/:id",
        Component: RequestDetails,
      },
    ],
  },
  {
    path: '*',
    Component: NotFound,
  },
]);