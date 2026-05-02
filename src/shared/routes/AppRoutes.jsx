import { Routes, Route } from "react-router-dom";
import Home from "../../modules/user/pages/Home";
import VoiceToEmail from "../../modules/user/pages/VoiceToEmail";  // ✅

function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/voice-to-email" element={<VoiceToEmail />} /> {/* ✅ */}
    </Routes>
  );
}

export default AppRoutes;

// import { Route, Routes } from "react-router-dom";
// import { Home } from "../../modules/user/pages/Home";
// import Login from "../../modules/user/pages/Login";
// import Register from "../../modules/user/pages/Register";

// export const AppRoutes = () => {
// 	return (
// 		<Routes>
// 			<Route path="/" element={<Home />} />
// 			<Route path="/login" element={<Login />} />
// 			<Route path="/register" element={<Register />} />
// 		</Routes>
// 	);
// };
