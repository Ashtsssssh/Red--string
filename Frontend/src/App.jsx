import { Routes,Route, Navigate } from "react-router";
import toast,{ Toaster } from "react-hot-toast"

import { ChatPage, LoginPage , CallPage , NotificationsPage , OnboardingPage , SignUpPage , HomePage } from "./pages/AllPages.jsx"

import PageLoader from "./components/PageLoader.jsx";
import useAuthUser from "./hooks/useAuthUser.jsx"





function App() {    


const {isLoading, authUser}=useAuthUser();

if(isLoading) return <PageLoader/> ;

const isAuthenticated = Boolean(authUser);
const isOnboarded = authUser?.isOnboarded;


return(
<div className='bg-gray-500 h-screen'>
  


  <Routes>
      <Route path="/" element={ isAuthenticated && isOnboarded ? <HomePage/> : <Navigate to={!isAuthenticated? "/login":"/onboarding"} />  } />
      <Route path="/signup" element={!isAuthenticated? <SignUpPage/>:<Navigate to="/"/>} /> 
      <Route path="/login" element={!isAuthenticated?<LoginPage/>:<Navigate to="/"/> } />
      <Route path="/notifications" element={isAuthenticated ? <NotificationsPage/>: <Navigate to="/login"/> } />
      <Route path="/call" element={ isAuthenticated ? <CallPage/>: <Navigate to="/login"/> } /> 
      <Route path="/chat" element={ isAuthenticated ? <ChatPage/>: <Navigate to="/login"/> } /> 
      <Route path="/onboarding" 
             element={  isAuthenticated ? ( isOnboarded?(<Navigate to="/"/>):( <OnboardingPage/>) ) : (<Navigate to="/login"/>) } 
              /> 
  </Routes>




  <Toaster />

 </div>

  )
};

export default App;
