import { useState } from "react";
import { useAppDispatch, useAppSelector } from "./hooks";
import { setName } from "./profileSlice";

function NameTab() {

  const name = useAppSelector((state) => state.profile.name);

  const dispatch = useAppDispatch();

  return (
    <div>
      <h2>Name</h2>
      <input
        value={name}
        onChange={(e) => dispatch(setName(e.target.value))}
        placeholder="Type your name"
      />
      <p>Hello, {name || "Stranger"}</p>
    </div>
  );
}

function AboutTab() {
  return (
    <div>
      <h2>About</h2>
      <p>Now switch back to Name. Is your text still there?</p>
    </div>
  );
}

export default function App() {
  const [tab, setTab] = useState<"name" | "about">("name");

  return (
    <div>
      <button onClick={() => setTab("name")}>Name</button>
      <button onClick={() => setTab("about")}>About</button>

      {tab === "name" ? <NameTab /> : <AboutTab />}
    </div>
  );
}
