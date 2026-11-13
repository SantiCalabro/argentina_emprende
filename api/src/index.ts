import "reflect-metadata";
import server from "./server";
import { PORT } from "./config/env";
import { AppDataSource } from "./config/data-source";

AppDataSource.initialize().then((res) => {
  console.log("Conexión exitosa");
  server.listen(PORT, () => {
    console.log(`Port listening on port ${PORT}`);
  });
});
