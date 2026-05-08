import { Route, Routes } from "react-router-dom";
import Landing from "./landing/landing";
import Header from "./base/header/header";
import Footer from "./base/footer/footer";

function App() {
  return (
    <>
      <Header />
      <main className="main">
        <Routes>
          <Route path="/" element={<Landing />} />
        </Routes>
        <Footer />
      </main>
    </>
  );
}

export default App;
