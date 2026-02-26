import { useNavigate } from "react-router-dom";

export default function About() {
  const navigate = useNavigate();

  // 👇 Prefetch only inside About
  const preloadHome = () => {
    import("./Home");
  };

  return (
    <div>
      <h1>About Page</h1>

      <button
        onMouseEnter={preloadHome}
        onFocus={preloadHome}
        onClick={() => navigate("/")}
      >
        Go To Home (Prefetched)
      </button>
    </div>
  );
}