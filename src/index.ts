import express from "express";
import dotenv from "dotenv";
import driversRouter from "./routes/drivers";
dotenv.config();

const app = express();

app.use(express.json());

app.use("/drivers", driversRouter);

app.listen(process.env.PORT ?? 8080, (error: any) => {
  if (error) {
    console.log(error);
  }

  console.log("Servidor rodando na porta 8080");
});
