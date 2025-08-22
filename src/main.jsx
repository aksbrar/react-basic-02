// imports
import {createRoot} from "react-dom/client"
import App from "./app.jsx"

// root
const root = createRoot(document.querySelector("#root"))

// render
root.render(<App/>)
