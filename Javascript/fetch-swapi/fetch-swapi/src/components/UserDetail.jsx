import React, { useState, useEffect } from "react";
import { useParams, useLocation, Link } from "react-router-dom";

function UserDetail() {
  const { id } = useParams();
  const location = useLocation();

  const passedUser = location.state?.user;
  const initialName = passedUser?.name || passedUser?.properties?.name || "";

  const [userName, setUserName] = useState(initialName);
  const [homeworldPath, setHomeworldPath] = useState(null);
  const [planet, setPlanet] = useState(null);
  const [loadingPlanet, setLoadingPlanet] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchUserDetails = async () => {
      try {
        const response = await fetch(`/api/v2/people/${id}`);
        if (!response.ok)
          throw new Error(`HTTP error! status: ${response.status}`);

        const data = await response.json();
        const props = data?.result?.properties || data?.properties;

        if (props) {
          setUserName(props.name);
          if (props.homeworld) {
            const relativePlanetPath = new URL(props.homeworld).pathname;
            setHomeworldPath(relativePlanetPath);
          }
        }
      } catch (err) {
        setError(err.message);
      }
    };

    fetchUserDetails();
  }, [id]);

  const handleShowPlanet = async () => {
    if (loadingPlanet || planet || !homeworldPath) return;

    setLoadingPlanet(true);
    setError(null);

    try {
      const response = await fetch(homeworldPath);
      if (!response.ok)
        throw new Error(`HTTP error! status: ${response.status}`);

      const data = await response.json();
      const planetName =
        data?.result?.properties?.name || data?.properties?.name || "Unknown";

      setPlanet(planetName);
    } catch (err) {
      setError("Failed to load home planet.");
    } finally {
      setLoadingPlanet(false);
    }
  };

  return (
    <div>
      <h2>{userName || "Loading user..."}</h2>

      {planet ? (
        <p>Home Planet: {planet}</p>
      ) : (
        <button
          onClick={handleShowPlanet}
          disabled={loadingPlanet || !homeworldPath}
        >
          {loadingPlanet ? "Loading..." : "Show home planet"}
        </button>
      )}

      {error && <p style={{ color: "red" }}>{error}</p>}

      <br />
      <Link to="/">← Back to Users</Link>
    </div>
  );
}

export default UserDetail;
