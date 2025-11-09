import { useContext } from "react";
import UserContext from "../contexts/UserContext";

export default function UserProfile() {
  const ctx = useContext(UserContext);
  if (!ctx) return null; 

  const { isOnline, setIsOnline } = ctx;

  return (
    <section>
      <p>User is {isOnline ? "en ligne" : "hors ligne"}</p>
      <button type="button" onClick={() => setIsOnline(!isOnline)}>
        click to change user status
      </button>
    </section>
  );
}
