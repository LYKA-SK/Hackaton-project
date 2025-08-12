import { BrowserRouter as Router, Route, Routes } from "react-router";
import Home from "./page/home";
const App = () => {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
      </Routes>
    </Router>
  );
};

export default App;
