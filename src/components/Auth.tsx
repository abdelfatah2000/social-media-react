import React from "react";
import { authData } from "../config/auth";

export default function AuthComponent() {
  return (
    <div>
      <h1 className="text-5xl font-extrabold tracking-tight text-primary">
        {authData.name}
      </h1>
      <p className="mt-4 text-2xl font-medium leading-snug">
        {authData.tagline}
      </p>

      <div className="brand-card">
        <p className="brand-label">{authData.about.eyebrow}</p>

        <p className="brand-title">{authData.about.title}</p>
        <p className="brand-decription">{authData.about.description}</p>
        <div className="stats-grid">
          {authData.about.stats.map((item) => (
            <div className="stats-card" key={item.label}>
              <p className="stats-value">{item.value}</p>
              <p className="stats-label">{item.label}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
