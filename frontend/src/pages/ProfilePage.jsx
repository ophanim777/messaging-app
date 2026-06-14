import {
  useEffect,
  useState,
} from "react";

import api from "../api/api";

function ProfilePage() {
  const [username,
    setUsername] =
    useState("");

  const [bio, setBio] =
    useState("");

  useEffect(() => {
    loadProfile();
  }, []);

  async function loadProfile() {
    const res =
      await api.get(
        "/users/me"
      );

    setUsername(
      res.data.username
    );

    setBio(
      res.data.bio || ""
    );
  }

  async function saveProfile() {
    await api.put(
      "/users/me",
      {
        username,
        bio,
      }
    );

    alert("Saved");
  }

  return (
    <div>
      <h1>Profile</h1>

      <input
        value={username}
        onChange={(e) =>
          setUsername(
            e.target.value
          )
        }
      />

      <textarea
        value={bio}
        onChange={(e) =>
          setBio(
            e.target.value
          )
        }
      />

      <button
        onClick={saveProfile}
      >
        Save
      </button>
    </div>
  );
}

export default ProfilePage;