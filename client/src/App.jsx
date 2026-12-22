import { Routes, Route, Navigate } from "react-router-dom";

import Login from "./pages/auth/Login";
import SignUp from "./pages/auth/SignUp";

import Dashboard from "./pages/Dashboard";
import Profile from "./pages/Profile";
import ErrorPage from "./pages/Error";
import NotFound from "./pages/NotFound";

import Overview from "./pages/Nav_pages/Overview";
import Add_Quiz from "./pages/Nav_pages/Add_Quiz";
import All_Quizes from "./pages/Nav_pages/All_Quizes";
import Give_Quiz from "./pages/Nav_pages/quiz_related/Give_Quiz";
import CreateLobby from "./pages/Nav_pages/CreateLobby";
import JoinLobby from "./pages/Nav_pages/JoinLobby";
import LobbyRoom from "./pages/Nav_pages/LobbyRoom";
import GiveRealQuiz from "./pages/Nav_pages/GiveRealQuiz";
import JoinPrivateRoom from "./components/JoinPrivateRoom";

import MyTests from "./pages/Nav_pages/MyTests";
import LeaderBoard from "./pages/Nav_pages/LeaderBoard";

import MyLobbies from "./pages/Nav_pages/MyLobbies";

import GetUserDetails from "./pages/Nav_pages/GetUserDetails";

import ChooseQuestion from "./pages/Nav_pages/ChooseQuestion";
import Select_question_text from "./pages/Nav_pages/Select_question_text";

import ForgotPassword from "./pages/Nav_pages/ForgotPassword";
import ChangePassword from "./pages/auth/ChangePassword";

import SeeSaved from "./pages/Nav_pages/SeeSaved";

import UserStatus from "./pages/Nav_pages/UserStatus";

import UpdateProfile from "./pages/Nav_pages/UpdateProfile";
import About from "./pages/Nav_pages/AboutMe"

function App() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/dashboard/overview" replace />} />

      <Route path="/dashboard" element={<Dashboard />}>
        <Route index element={<Navigate to="overview" replace />} />
        <Route path="overview" element={<Overview />} />

        <Route path="create-quiz" element={<Add_Quiz />} />
        <Route path="all-quizzes" element={<All_Quizes />} />
        <Route path=":quizId/start" element={<Give_Quiz />} />

        <Route path="create-lobby" element={<CreateLobby />} />
        <Route path="join-lobby" element={<JoinLobby />} />
        <Route path="join-private-room" element={<JoinPrivateRoom />} />
        <Route path="lobby/:lobbyId" element={<LobbyRoom />} />
        <Route path=":lobbyId/realquiz-start" element={<GiveRealQuiz />} />
        <Route path="my-tests" element={<MyTests />} />
        <Route path="leaderboard" element={<LeaderBoard />} />
        <Route path="my-lobbies" element={<MyLobbies />} />
        <Route path="profile/:userId"  element={<GetUserDetails/>}/>

        <Route path="profile" element={<Profile />} />

        <Route path="choose-question" element={<ChooseQuestion/>}/>
        <Route path="coustom-text" element={<Select_question_text/>}/>

        <Route path="forgot-password" element={<ForgotPassword/>}/>
        <Route path="change-password" element={<ChangePassword/>}/>
        <Route path="saved" element={<SeeSaved/>}/>

        <Route path="user-status" element={<UserStatus/>}/>

        <Route path="update-profile" element={<UpdateProfile/>}/>
      </Route>
        <Route path="/about" element={<About/>}/>

      <Route path="/login" element={<Login />} />
      <Route path="/signup" element={<SignUp />} />

      <Route path="/error" element={<ErrorPage />} />
      <Route path="*" element={<NotFound />} />

    </Routes>
  );
}

export default App;