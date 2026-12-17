import { Container } from "react-bootstrap";
import { Route, Routes } from "react-router";
import MyHeader from "./component/MyHeader";
import HomePage from "./pages/HomePage";
import SavePage from "./pages/SavePage";
import DetPage from "./pages/DetPage";

const App = () => (
  <>
    <MyHeader />
    <Container className="py-4">
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/save" element={<SavePage />} />
        <Route path="/article/:id" element={<DetPage/>} /> 
      </Routes>
    </Container>
  </>
);

export default App;