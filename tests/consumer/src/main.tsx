// Follows the usage in the root README.
import "@arbeidstilsynet/design-css";
import "@arbeidstilsynet/design-css/theme.css";
import { Alert, Button, Header } from "@arbeidstilsynet/design-react";
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";

function App() {
  return (
    <>
      <Header />
      <Button variant="primary" data-color="korall">
        Click me
      </Button>
      <Alert data-color="warning">Alert</Alert>
    </>
  );
}

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
