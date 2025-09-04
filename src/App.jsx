import React from "react";
import NavigationBar from "./components/Navbar";
import Mission from "./components/Mission";
import Programs from "./components/Programs";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

// Import image
import heroImage from "./assets/image.jpg";

function App() {
  return (
    <>
      <NavigationBar />

      {/* Hero Section */}
      <div
        id="home"
        className="hero text-center d-flex flex-column justify-content-center align-items-center"
        style={{
          minHeight: "80vh",
          backgroundImage: `url(${heroImage})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
          color: "white", // ensures text is visible
          textShadow: "1px 1px 4px rgba(0,0,0,0.7)" // optional for readability
        }}
      >
        <h1 className="display-4 mb-3 text-primary">
          Welcome to Anshumat.org
        </h1>
        <p className="lead mb-5 fw-bold">
          Empowering individuals through knowledge, mentorship, and career growth.
        </p>
        <a href="#contact" className="btn btn-primary btn-lg">
          Get Involved
        </a>
      </div>

      {/* Other sections */}
      <Mission />
      <Programs />
      <Contact />
      <Footer />
    </>
  );
}

export default App;
