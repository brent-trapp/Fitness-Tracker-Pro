import { useEffect, useState } from "react";
import { useAuth } from "../auth/AuthContext";
import { useParams, useNavigate } from "react-router";
import { deleteActivity, getActivity } from "../api/activities";

export default function ActivityDetails() {
  const { token } = useAuth();
  const { id } = useParams();
  const navigate = useNavigate();
  const [activity, setActivity] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    const syncActivity = async () => {
      const data = await getActivity(id);
      setActivity(data);
    };
    syncActivity();
  }, [id]);

  const tryDelete = async () => {
    setError(null);

    try {
      await deleteActivity(token, activity.id);
      navigate("/activities");
    } catch (e) {
      setError(e.message);
    }
  };

  if (!activity) return <p>loading...</p>;

  return (
    <>
      <table>
        <thead>
          <th>Name:</th>
          <th>Description:</th>
          <th>Creator's Name:</th>
        </thead>
        <tbody>
          <tr>
            <td>{activity.name}</td>
            <td>{activity.description}</td>
            <td>{activity.creatorName}</td>
          </tr>
        </tbody>
      </table>
      {token && <button onClick={tryDelete}>Delete</button>}
      {error && <p role="alert">{error}</p>}
    </>
  );
}
