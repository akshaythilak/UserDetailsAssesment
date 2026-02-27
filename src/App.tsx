import { BrowserRouter, Routes, Route } from "react-router-dom";
import UsersPage from "./component/UserDetails";
import UserDetailsPage from "./page/UserDetailsPage";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<UsersPage />} />
        <Route path="/users/:id" element={<UserDetailsPage />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;