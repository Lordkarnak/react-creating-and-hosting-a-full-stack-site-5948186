import express, { application } from "express";
import dbSetup from "./db.js";

const app = express();

app.use(express.json());

let db;

app.get("/api/articles/:name", async (request, response) => {
  const { name } = request.params;
  const article = await db.collection("articles").findOne({ name });

  response.json(article);
});

app.post("/api/articles/:name/upvote", async (request, response) => {
  const { name } = request.params;
  const updatedArticle = await db.collection("articles").findOneAndUpdate(
    {
      name,
    },
    {
      $inc: { upvotes: 1 },
    },
    { returnDocument: "after" },
  );

  response.json(updatedArticle);
});

app.post("/api/articles/:name/comments", async (request, response) => {
  const { name } = request.params;
  const { postedBy, text } = request.body;

  const updatedArticle = await db.collection("articles").findOneAndUpdate(
    { name },
    {
      $push: { comments: { postedBy, text } },
    },
    { returnDocument: "after" },
  );

  response.json(updatedArticle);
});

async function start() {
  db = await dbSetup();
  app.listen(8000, function () {
    console.log("Server is listening on port 8000");
  });
}

start();
