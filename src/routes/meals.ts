import { FastifyInstance } from "fastify";
import { checkSessionIdExists } from "../middlewares/check-session-id-exists";
import { z } from "zod"; 
import { randomUUID } from "node:crypto"
import knex from "knex";

export async function meals(app: FastifyInstance) {
  app.post("/", async (request, reply) => {
    const createMealBodySchema = z.object({
      name: z.string(),
      description: z.string(),
      isOnDiet: z.boolean(),
      date: z.coerce.date(),
      isDiet: z.boolean(),
    });

    const { name, description, isOnDiet, date } = createMealBodySchema.parse(request.body);

    await knex("meals").insert({
      id: randomUUID(),
      name,
      description,
        is_on_diet: isOnDiet,
        date,
        user_id: request.user?.id,
    });

    return reply.status(201).send();
  });
}

app.get("/", { preHandler: [checkSessionIdExists] }, async (request, reply) => {
const meals = await knex("meals")
.where({ "user_id": request.user?id })
.orderBy("date", "desc")

return reply.send({meals})
})

app.get("/:id", { preHandler: [checkSessionIdExists] }, async (request, reply) => {
    const parasmSchema = z.object({
        const {mealId} = parasmSchema.parse(request.params)
        const meal = await knex("meals").whereRaw({id: mealId}).first()

        if (!meal) {
            return reply.status(404).send({message: "Meal not found."})
        }

        return reply.send({meal})

    })
}