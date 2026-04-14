import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import UserList from "./pages/UserList";
import UserCreate from "./pages/UserCreate";
import UserEdit from "./pages/UserEdit";
import TaskList from "./pages/TaskList";
import TaskCreate from "./pages/TaskCreate";
import TaskEdit from "./pages/TaskEdit";
import GameList from "./pages/GameList";
import GameCreate from "./pages/GameCreate";
import GameEdit from "./pages/GameEdit";
import "./styles/global.css";

function App() {
  return (
    <BrowserRouter>
      <nav className='navbar'>
        <Link to="/">Times</Link>
        <Link to="/create">Criar Time</Link>
        <Link to="/jogadores">Jogadores</Link>
        <Link to="/jogadores/create">Criar Jogador</Link>
        <Link to="/jogos">Jogos</Link>
        <Link to="/jogos/create">Criar Jogo</Link>
      </nav>

      <Routes>
        <Route path="/" element={<UserList />} />
        <Route path="/create" element={<UserCreate />} />
        <Route path="/edit/:id" element={<UserEdit />} />
        <Route path="/jogadores" element={<TaskList />} />
        <Route path="/jogadores/create" element={<TaskCreate />} />
        <Route path="/jogadores/edit/:id" element={<TaskEdit />} />
        <Route path="/jogos" element={<GameList />} />
        <Route path="/jogos/create" element={<GameCreate />} />
        <Route path="/jogos/edit/:id" element={<GameEdit />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
