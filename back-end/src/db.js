import { MongoClient, ServerApiVersion } from "mongodb";

export default function dbSetup() {
  async function connectToDb() {
    const uri = "mongodb://127.0.0.1:27017";
    const client = new MongoClient(uri, {
      serverApi: {
        version: ServerApiVersion.v1,
        string: true,
        deprecationErrors: true,
      },
    });

    await client.connect();
    return client.db("full-stack-react-db");
  }

  return connectToDb();
}
