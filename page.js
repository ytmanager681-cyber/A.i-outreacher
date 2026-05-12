"use client";
import { useState } from "react";

export default function Home() {
  const [niche, setNiche] = useState("finance");
  const [leads, setLeads] = useState([]);
  const [status, setStatus] = useState("");

  const discover = async () => {
    setStatus("Discovering channels...");
    try {
      const res = await fetch("/api/discover?niche=" + encodeURIComponent(niche));
      const data = await res.json();
      setLeads(data.channels || []);
      setStatus(`Found ${data.channels?.length || 0} channels`);
    } catch (e) {
      setStatus("Error: " + e.message);
    }
  };

  return (
    <div className="p-4 max-w-2xl mx-auto">
      <h1 className="text-2xl font-bold mb-4">YouTube Outreach</h1>
      <div className="mb-4">
        <input 
          value={niche} 
          onChange={e => setNiche(e.target.value)}
          placeholder="Enter niche"
          className="border p-2 mr-2"
        />
        <button onClick={discover} className="bg-blue-500 text-white px-4 py-2">
          Discover
        </button>
      </div>
      {status && <p className="mb-4">{status}</p>}
      {leads.length > 0 && (
        <ul>
          {leads.map((ch, i) => (
            <li key={i} className="border-b py-2">
              <a href={ch.url} target="_blank" className="text-blue-600">{ch.name}</a>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
