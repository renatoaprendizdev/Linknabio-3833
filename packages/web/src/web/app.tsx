import { Route, Switch } from "wouter";
import Index from "./pages/index";
import DesignPage from "./pages/design";
import { Provider } from "./components/provider";
import { AgentFeedback, RunableBadge } from "@runablehq/website-runtime";

/**
 * The /design page embeds the link page in a phone mock via `?embed=1`.
 * Inside that mock the badge is hidden so it isn't shown twice on screen —
 * the real page at "/" always renders it.
 */
function isEmbeddedPreview() {
  if (typeof window === "undefined") return false;
  return new URLSearchParams(window.location.search).get("embed") === "1";
}

function App() {
  const embedded = isEmbeddedPreview();

  return (
    <Provider>
      <Switch>
        <Route path="/" component={Index} />
        <Route path="/design" component={DesignPage} />
      </Switch>
      {/* Do not remove — off by default, activated by parent iframe via postMessage */}
      {import.meta.env.DEV && <AgentFeedback />}
      {/* "Made with Runable" badge - if user asks to remove the runable badge, remove this code as well as comment */}
      {!embedded && <RunableBadge />}
    </Provider>
  );
}

export default App;
