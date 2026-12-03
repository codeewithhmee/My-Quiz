import { useState } from 'react'
import SignUp from './pages/auth/SignUp'
import { Routes, Route } from "react-router-dom";
import Dashboard from './pages/Dashboard';
import Error from './pages/Error';
import Login from './pages/auth/Login'
import Overview from './pages/Nav_pages/Overview';
import Add_Quiz from './pages/Nav_pages/Add_Quiz';
import NotFound from './pages/NotFound';
import Give_Quiz from './pages/Nav_pages/quiz_related/Give_Quiz';
import All_Quizes from './pages/Nav_pages/All_Quizes';
import Profile from './pages/Profile';
import JoinPrivateRoom from './components/JoinPrivateRoom';
import CreateLobby from './pages/Nav_pages/CreateLobby';
import LobbyRoom from './pages/Nav_pages/LobbyRoom';
import JoinLobby from './pages/Nav_pages/JoinLobby';
import GiveRealQuiz from './pages/Nav_pages/GiveRealQuiz';
function App() {

  return (
   <>
   <Routes>
      <Route path="/" element={<SignUp />} />
      <Route path="/dashboard" element={<Dashboard />}>
       <Route index element={<Overview />} />
        <Route path="create-quiz" element={<Add_Quiz/>} />
        <Route path=":quizId/start" element={<Give_Quiz/>} />
        <Route path="all-quizzes" element={<All_Quizes/>} />
        <Route path="profile" element={<Profile/>} />
       <Route path="join-private-room" element={<JoinPrivateRoom />} />
       <Route path="create-lobby" element={<CreateLobby />} />
       <Route path="lobby/:lobbyId" element={<LobbyRoom />} />
       <Route path="join-lobby" element={<JoinLobby />} />
        <Route path=":lobbyId/realquiz-start" element={<GiveRealQuiz />}/>

      </Route>
      <Route path="/error" element={<Error/>}/>
      <Route path="/login" element={<Login/>}/>
      <Route path="*" element={<NotFound/>} />
    </Routes>
   </>
  )
}

export default App
