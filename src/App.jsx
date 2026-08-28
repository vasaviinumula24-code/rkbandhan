import { Navigate, Route, Routes } from "react-router-dom";
import MessagePage from "./pages/MessagePage.jsx";
import PhotosPage from "./pages/PhotosPage.jsx";
import QuestionOnePage from "./pages/QuestionOnePage.jsx";
import QuestionTwoPage from "./pages/QuestionTwoPage.jsx";
import QuestionThreePage from "./pages/QuestionThreePage.jsx";

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<MessagePage />} />
      <Route path="/photos" element={<PhotosPage />} />
      <Route path="/question-one" element={<QuestionOnePage />} />
      <Route path="/question-two" element={<QuestionTwoPage />} />
      <Route path="/question-three" element={<QuestionThreePage />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
