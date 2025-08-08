import app from "./app.js";
import { port } from "./config/config.js";

app.listen(port);
console.log(`server on port ${port}`);
