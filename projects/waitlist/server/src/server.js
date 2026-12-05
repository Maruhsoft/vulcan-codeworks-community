// Author: Vulcan CodeWorks
// The entry point starts the already-configured Express application.
import { app } from "./app.js";
import { env } from "./config/env.js";

app.listen(env.port, () => {
  console.log(`Waitlist API listening at http://localhost:${env.port}`);
});
