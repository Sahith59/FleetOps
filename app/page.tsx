import FleetConsole from "./fleet/fleet-console";
import AuthPanel from "./fleet/auth-panel";
import { currentUser } from "./lib/session";
import { endpointDefinitions, publicUser, users } from "./lib/data";

export default async function Home() {
  const user = await currentUser();

  return (
    <main className="shell">
      <header className="topbar">
        <div className="brand">
          <div className="mark">FC</div>
          <div>
            <h1>FleetOps Control</h1>
            <span>Dispatch, finance, field assets</span>
          </div>
        </div>
        {user ? (
          <form action="/api/logout" method="post" className="user-chip">
            <span>{user.name} / {user.id}</span>
            <button type="submit">Sign out</button>
          </form>
        ) : (
          <div className="user-chip">Session required</div>
        )}
      </header>

      <section className="hero">
        <div className="hero-copy">
          <p className="eyebrow">BoLD fixture / App 5</p>
          <h2>One control room, twelve broken object doors.</h2>
          <p>
            A realistic logistics operations console with authenticated users, sensitive operational records, and a
            deliberately broad set of BOLA/IDOR endpoints. The UI is built to make repeatable BoLD traffic easy before
            deployment.
          </p>
          <div className="metrics">
            <div className="metric">
              <strong>{endpointDefinitions.length}</strong>
              <label>vulnerable routes</label>
            </div>
            <div className="metric">
              <strong>{users.length}</strong>
              <label>seed users</label>
            </div>
            <div className="metric">
              <strong>36</strong>
              <label>seed objects</label>
            </div>
          </div>
        </div>

        {!user ? <AuthPanel /> : (
          <div className="auth-panel">
            <h3>Current operator</h3>
            <p className="status-line">{user.role} / {user.region}</p>
            <p>
              Use the matrix below to fetch records owned by other users. The API will authenticate this session and
              then intentionally skip the object-owner check.
            </p>
          </div>
        )}
      </section>

      {user ? (
        <FleetConsole
          currentUser={user}
          users={users.map(publicUser)}
          endpoints={endpointDefinitions}
        />
      ) : null}
    </main>
  );
}
