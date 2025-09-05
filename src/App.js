import logo from './logo.svg';
import { BrowserRouter as Router,Routes,Route,Navigate} from 'react-router-dom';
import './App.css';
import LoginData from './pages/LoginData';
import Dashboard from './pages/Dashboard';
import AdminPage from './pages/AdminPage';
import CreateUserPage from './pages/CreateUserPage';
import UpdateUserPage from './pages/UpdateUserPage';
import ProtectedRoute from './ProtectedRoute';
import { getToken, getUserRole } from './utils/auth';
import UserDashboard from './pages/UserDashboard';
import UpdateUserDetail from './pages/UpdateUserDetail';

function App() {
  const token=getToken();
  const role=getUserRole();
 

  return (  
    <Router>
      <Routes>
        {/* Login route */}
        <Route
          path="/"
          element={token ? <Navigate to={role === "ROLE_ADMIN" ? "/dashboard" : "/user-dashboard"} /> : <LoginData />}
        />

        {/* Admin dashboard */}
        <Route
          path="/dashboard"
          element={
            <ProtectedRoute adminOnly>
              <Dashboard />
            </ProtectedRoute>
          }
        />

        {/* Normal user dashboard */}
        <Route
          path="/user-dashboard"
          element={
            <ProtectedRoute>
              <UserDashboard />
            </ProtectedRoute>
          }
        />
        <Route
  path="/update-user-details/:id"
  element={
    <ProtectedRoute>
      <UpdateUserDetail />
    </ProtectedRoute>
  }
/>
  <Route
    path="/admin"
    element={
      <ProtectedRoute adminOnly>
        <AdminPage />
      </ProtectedRoute>
    }
  />
  <Route
    path="/create-user"
    element={
      <ProtectedRoute adminOnly>
        <CreateUserPage />
      </ProtectedRoute>
    }
  />
  <Route
    path="/update-user/:id"
    element={
      <ProtectedRoute adminOnly>
        <UpdateUserPage />
      </ProtectedRoute>
    }
  />
      </Routes>
    </Router>
  );
}


export default App;
