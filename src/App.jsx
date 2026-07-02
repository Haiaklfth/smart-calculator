import "./App.css";
import Header from "./components/Header";
import Calculator from "./components/Calculator";
import Graph from "./components/Graph";
import Footer from "./components/Footer";

function App() {
  return (
    <div className="app">
      <Header />
      <Calculator />
      <Graph />
      <Footer />
    </div> 
  );
}

export default App;