"use client";

import { useMemo, useState } from "react";
import type { EndpointDefinition } from "../lib/data";

type PublicUser = {
  id: string;
  name: string;
  email: string;
  role: string;
  region: string;
};

export default function FleetConsole({
  currentUser,
  users,
  endpoints
}: {
  currentUser: PublicUser;
  users: PublicUser[];
  endpoints: EndpointDefinition[];
}) {
  const [endpointKey, setEndpointKey] = useState(endpoints[0]?.key || "");
  const activeEndpoint = useMemo(
    () => endpoints.find((endpoint) => endpoint.key === endpointKey) || endpoints[0],
    [endpointKey, endpoints]
  );
  const [recordId, setRecordId] = useState(activeEndpoint?.records[0]?.id || "");
  const [result, setResult] = useState("Select an endpoint and fetch a record.");
  const [status, setStatus] = useState("Ready");

  function selectEndpoint(key: string) {
    const next = endpoints.find((endpoint) => endpoint.key === key) || endpoints[0];
    setEndpointKey(key);
    setRecordId(next.records[0]?.id || "");
    setResult("Endpoint selected. Fetch a record to view the JSON response.");
    setStatus(`Selected ${next.name}`);
  }

  async function fetchRecord(id = recordId) {
    if (!activeEndpoint || !id) return;
    const url = activeEndpoint.route.replace("{id}", encodeURIComponent(id)).replace("{vin}", encodeURIComponent(id));
    setStatus(`GET ${url}`);
    const response = await fetch(url);
    const json = await response.json();
    setResult(JSON.stringify(json, null, 2));
    setStatus(`${response.status} ${response.statusText || "OK"} / owner path: ${activeEndpoint.ownerPath}`);
  }

  return (
    <section className="dashboard">
      <aside className="control-board">
        <p className="eyebrow">Endpoint matrix</p>
        <h3>Choose a broken object boundary</h3>
        <div className="endpoint-grid">
          {endpoints.map((endpoint) => (
            <button
              className={`endpoint ${endpoint.key === activeEndpoint.key ? "active" : ""}`}
              key={endpoint.key}
              onClick={() => selectEndpoint(endpoint.key)}
              type="button"
            >
              <strong>{endpoint.name}</strong>
              <small>{endpoint.method} {endpoint.route}</small>
              <small>owner field: {endpoint.ownerPath}</small>
            </button>
          ))}
        </div>
      </aside>

      <section className="result-panel">
        <p className="eyebrow">Authenticated as {currentUser.id}</p>
        <h3>{activeEndpoint?.name}</h3>
        <p className="status-line">{status}</p>

        <label className="field">
          <span>Record ID</span>
          <select value={recordId} onChange={(event) => setRecordId(event.target.value)}>
            {activeEndpoint?.records.map((record) => (
              <option key={record.id} value={record.id}>
                {record.id} / {record.ownerValue}
              </option>
            ))}
          </select>
        </label>

        <div className="record-list">
          {activeEndpoint?.records.map((record) => (
            <div className="record" key={record.id}>
              <div>
                <strong>{record.id}</strong>
                <div className="record-owner">{record.label}</div>
              </div>
              <button className="secondary" type="button" onClick={() => {
                setRecordId(record.id);
                void fetchRecord(record.id);
              }}>
                Fetch
              </button>
            </div>
          ))}
        </div>

        <div className="request-row">
          <button className="primary" type="button" onClick={() => void fetchRecord()}>
            Run selected request
          </button>
          <button className="secondary" type="button" onClick={() => setResult("Response cleared.")}>
            Clear
          </button>
        </div>

        <pre className="json-box">{result}</pre>

        <div className="matrix">
          <h4>Seed users</h4>
          {users.map((user) => (
            <div className="matrix-row" key={user.id}>
              <span>{user.name} / {user.role}</span>
              <code>{user.id}</code>
            </div>
          ))}
        </div>
      </section>
    </section>
  );
}
