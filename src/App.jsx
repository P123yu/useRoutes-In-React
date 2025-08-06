import { BrowserRouter } from "react-router-dom";
import Landing from "./Landing";

function App() {
  return (
    <div>
      <BrowserRouter>
        <Landing />
      </BrowserRouter>
    </div>
  );
}

export default App;
