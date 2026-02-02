import express from "express";
import { connect } from "mongoose";
import { Routes } from "./utils/route.interface";

class App {
  public app = express();
  public port = 4000;

  constructor(routes: Routes[]) {
    this.initializeMiddlewares();
    this.initializeRoutes(routes);
    this.connectDB();
  }

  private initializeMiddlewares() {
    this.app.use(express.json());
  }

  private initializeRoutes(routes: Routes[]) {
    routes.forEach((route) => {
      this.app.use("/", route.router);
    });
    console.log("Routes initialized");
  }

  private async connectDB() {
    try {
      await connect(process.env.MONGO_URI!);
      console.log("database connected");
    } catch {
      console.log("database not connected");
    }
  }

  public start() {
    this.app.listen(this.port, () => {
      console.log(`server is running on port ${this.port}`);
    });
  }
}

export default App;
