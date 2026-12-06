import express from "express";

const articleInfo = [
  { name: "learn-node", upvotes: 0 },
  { name: "learn-react", upvotes: 0 },
  { name: "mongodb", upvotes: 0 },
];

const app = express();

app.use(express.json());

app.post("/api/articles/:name/upvote", (request, response) => {
  const article = articleInfo.find((a) => a.name === request.params.name);
  article.upvotes += 1;

  response.send(
    "Success! The article " +
      request.params.name +
      " has " +
      article.upvotes +
      " upvotes!",
  );
});

app.listen(8000, function () {
  console.log("Server is listening on porn 8000");
});
