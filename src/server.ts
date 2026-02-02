import "dotenv/config";
import App from "./app";
import TodoRoutes from "./routes/todo.routes";

const app = new App([new TodoRoutes()]);

app.start();
