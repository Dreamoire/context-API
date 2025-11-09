import { useState } from "react";
import "./App.css";
import UserContext from "./contexts/UserContext";
import UserProfile from "./components/UserProfile";

export default function App() {
  const [isOnline, setIsOnline] = useState(false); // state в верхнем компоненте

  return (
    <UserContext.Provider value={{ isOnline, setIsOnline }}>
      <main className="App">
        <UserProfile />
      </main>
    </UserContext.Provider>
  );
}
