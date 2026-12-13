import { useState } from "react";

/*
  BUG: Typed name disappears when switching tabs.

  WHY: `name` is stored with useState inside NameTab. Switching tabs unmounts
  NameTab, and its state is removed with it.

  FIX: Move `name` into the Redux store, which lives above all components and
  never unmounts. Leave `tab` in useState: only App uses it, and App never unmounts.

  STEPS:
  1. Slice (profileSlice.ts): defines the data ({ name: "" }) and the ways it
     can change (setName reducer). createSlice auto-generates the setName action.
  2. Store (store.ts): the single box holding all slices. The key you register
     the slice under sets the path: { profile: ... } → state.profile.name.
  3. Hooks (hooks.ts): typed useAppSelector / useAppDispatch so TypeScript
     knows the shape of the state.
  4. Provider (main.tsx): wraps <App /> so every component can reach the store.
  5. Component (App.tsx): swap useState for:
       READ:  useAppSelector(state => state.profile.name)
       WRITE: dispatch(setName(value))

  RESULT: NameTab still unmounts, but it no longer owns the data. When it
  mounts again, it reads the same value back from the store.
*/

function NameTab() {
  const [name, setName] = useState("");

  return (
    <div>
      <h2>Name</h2>
      <input
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="Type your name"
      />
      <p>Hello, {name || "stranger"}</p>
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
