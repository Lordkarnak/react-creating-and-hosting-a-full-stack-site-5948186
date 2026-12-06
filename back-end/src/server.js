import express, { application } from "express";

const articleInfo = [
  { name: "learn-node", upvotes: 0, comments: [] },
  { name: "learn-react", upvotes: 0, comments: [] },
  { name: "mongodb", upvotes: 0, comments: [] },
];

const app = express();

app.use(express.json());

app.post("/api/articles/:name/upvote", (request, response) => {
  const article = articleInfo.find((a) => a.name === request.params.name);
  article.upvotes += 1;

  response.json(article);
});

app.post("/api/articles/:name/comments", (request, response) => {
  const { name } = request.params;
  const { postedBy, text } = request.body;

  const article = articleInfo.find((a) => a.name === name);

  article.comments.push({
    postedBy,
    text,
  });

  response.json(article);
});

app.listen(8000, function () {
  console.log("Server is listening on porn 8000");
});
