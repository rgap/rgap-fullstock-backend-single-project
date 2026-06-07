import env from "@/env.js";
import app from "@/app.js";
import { testConnection } from "@/db/index.js";

await testConnection();

app.listen(env.PORT, () => {
  console.log(`Servidor HTTP corriendo en http://localhost:${env.PORT}`);
});