import { createRoot } from "react-dom/client";
import { Provider } from "react-redux";   // + added
import { store } from "./store";          // + added
import App from "./App";

createRoot(document.getElementById("root")!).render(
  // Every component inside Provider can now read from and dispatch to the store.
  <Provider store={store}>
    <App />
  </Provider>
);