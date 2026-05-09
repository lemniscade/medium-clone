import ReactDOM from "react-dom/client";
import App from "./App";
import { QueryProvider } from "./app/providers/query-proider";


ReactDOM.createRoot(document.getElementById("root")!).render(
  <QueryProvider>
    <App />
  </QueryProvider>
);