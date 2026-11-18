import "reflect-metadata";
import server from "./server";
import { PORT } from "./config/env";
import { AppDataSource } from "./config/data-source";
// import { preloadData } from "./helpers/preloadData";

AppDataSource.initialize().then((res) => {
  console.log("Conexión exitosa");
  // preloadData().then((res) => {
  server.listen(PORT, () => {
    console.log(`Port listening on port ${PORT}`);
  });
  // });
});
