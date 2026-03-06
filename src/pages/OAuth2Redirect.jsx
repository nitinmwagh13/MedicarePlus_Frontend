import { useEffect } from "react";
import { useNavigate } from "react-router-dom";

export default function OAuth2Redirect() {

  const navigate = useNavigate();

  useEffect(() => {

    const params = new URLSearchParams(window.location.search);

    const token = params.get("token");
    const role = params.get("role");
    const fullName = params.get("fullName");
    const userId = params.get("userId");

    if (token) {
      localStorage.setItem("token", token);
      localStorage.setItem("role", role);
      localStorage.setItem("fullName", fullName);
      localStorage.setItem("userId", userId);

      navigate("/dashboard");
    }

  }, [navigate]);

  return <h3>Logging you in...</h3>;
}