import fastify from "fastify";
import cookie from "@fastify/cookie";
import { usersRoutes } from "./routes/users";
import { meals} from "./routes/meals";

export const app = fastify() 

app.register(cookie)

app.register(usersRoutes, {"prefix": "./routes"})
app.register(meals, {"prefix": "./meals"})