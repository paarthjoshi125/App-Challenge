import "./App.css";
import "./Global.css";
import Card from "./components/Card";
import Navbar from "./components/Navbar";
import QA from "./components/Q&A/accordion"; 
function App() {
  return (
    <div className="mainbody">
      <Navbar></Navbar>
      <div className="title">
        <h1>Ryka and Paarth</h1>
      </div>
      <Card>
        <h3>Card 1</h3>
      </Card>
      <QA></QA>
    </div>
  );
}

export default App;
