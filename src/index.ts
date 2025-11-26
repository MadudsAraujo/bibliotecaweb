import express from "express";
import bodyParser from "body-parser";
import { AppDataSource } from "./data-source";
import { LivroController } from "./controller/LivroController";

const app = express();
app.use(bodyParser.json());

AppDataSource.initialize().then(() => {
  console.log("Data Source initialized.");

  app.post("/api/livros", LivroController.create);
  app.get("/api/livros", LivroController.getAll);
  app.get("/api/livros/:id", LivroController.getById);
  app.put("/api/livros/:id", LivroController.update);
  app.patch("/api/livros/:id", LivroController.update);
  app.delete("/api/livros/:id", LivroController.remove);

  const port = process.env.PORT || 3000;
  app.listen(port, () => console.log(`Server running on http://localhost:${port}`));
});
