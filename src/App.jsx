import React, { lazy, Suspense, useState } from "react";
import "./index.css";

const User = lazy(() => import("./User"));

function App() {
  const [load, setLoad] = useState(false);

  return (
    <div className="app-container">
      <h1 className="title">Lazy Loading Demo</h1>

      <button className="load-btn" onClick={() => setLoad(true)}>
        Load User
      </button>

      {load && (
        <Suspense fallback={<h3 className="loading">Loading user data...</h3>}>
          <User />
        </Suspense>
      )}
    </div>
  );
}

export default App;
