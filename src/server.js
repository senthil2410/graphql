import express from "express";
import cors from "cors";
import { buildSchema } from "graphql";
import { createHandler } from "graphql-http/lib/use/express";
import userSchema from "./schema/userSchema.js";
import userResolver from "./resolver/userResolver.js";
import productResolver from "./resolver/productResolver.js";
import productSchema from "./schema/productSchema.js";
import sharedSchema from "./schema/queryMutationSchema.js"
import connectDb from "./config/db.js";

const app=express();
app.use(cors());
app.use(express.json());

connectDb();

const combineSchema = ` ${userSchema}${productSchema}${sharedSchema}`;

const schema = buildSchema(combineSchema);

const rootValue = {...userResolver,...productResolver,};

app.use("/graphql",createHandler(
    {
        schema,
        rootValue
    }));


app.listen(4000,()=>
{
    console.log("Server is running on port 4000");
})
