import { Link } from "react-router-dom";

export default function Home() {
  return (
    <div>
      <h1>Welcome to Dashboard</h1>
      <Link to="/voice-to-email">
        <button>Go to Voice-to-Email</button>
      </Link>
    </div>
  );
}
