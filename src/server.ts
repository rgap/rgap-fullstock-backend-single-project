import env from "@/env.js";
import app from "@/app.js";

app.listen(env.PORT, () => {
  console.log(`Servidor HTTP corriendo en http://localhost:${env.PORT}`);
});