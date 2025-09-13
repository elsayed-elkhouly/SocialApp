
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import './App.css'
import Layout from './components/Layout/Layout'
import Home from './components/Home/Home'
import Login from './components/Login/Login'
import Register from './components/Regiseter/Register'
import { Toaster } from 'react-hot-toast'
import AuthContextProvider from './Context/AuthContext'
import ProtectRoute from './components/ProtectRoute/ProtectRoute'
import Profile from './components/Profile/Profile'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import PostDetails from './components/PostDetails/PostDetails'
import ChangePassword from './components/Changepassord/ChangePassword'

function App() {

  const Client = new QueryClient({})
  const router = createBrowserRouter([{
    path: "", element: <Layout />, children: [
      { index: true, element: <ProtectRoute><Home /></ProtectRoute> },
      { path: "/profile", element: <ProtectRoute><Profile /></ProtectRoute> },
      { path: "/ChangePassword", element: <ProtectRoute><ChangePassword/></ProtectRoute> },
      { path: "/PostDetails/:id", element: <ProtectRoute><PostDetails /></ProtectRoute> },
      { path: "login", element: <Login /> },
      { path: "register", element: <Register /> }
    ]
  }])



  return (
    <AuthContextProvider>
      <QueryClientProvider client={Client}>
        <Toaster />
        <RouterProvider router={router} />
      </QueryClientProvider>
    </AuthContextProvider>
  )
}

export default App
