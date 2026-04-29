import { Navigate } from "react-router-dom";

const getStoredUser = () => {
  try {
    return JSON.parse(localStorage.getItem("user"));
  } catch {
    return null;
  }
};

function Dashboard() {
  const user = getStoredUser();

  if (!user?.id) {
    return <Navigate to="/login" replace />;
  }

  const fullName = [user.firstName, user.lastName].filter(Boolean).join(" ");

  return (
    <main className="dashboard-shell">
      <section className="dashboard-card">
        <p className="dashboard-kicker">Dashboard</p>
        <h1>Welcome, {fullName || "User"}</h1>
        <p>You have logged in successfully.</p>
      </section>
    </main>
  );
}

export default Dashboard;
