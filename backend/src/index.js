import express from "express"
import { createToolDatabase } from "./tools/toolsDB.js";
const app = express();
const port = 3000;

app.get('/', (req, res) => {
  res.send('Hello World!');
});

createToolDatabase().then(
  app.listen(port, () => {
  console.log(`app listening on port ${port}`);
}));