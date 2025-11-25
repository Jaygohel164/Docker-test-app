const express = require("express");
const app = express();
const path = require("path");
const MongoClient = require("mongodb").MongoClient;

const PORT = 5050;

// Use environment variable from Docker Compose
const MONGO_URL = process.env.MONGO_URL;

const client = new MongoClient(MONGO_URL);

app.use(express.urlencoded({ extended: true }));
app.use(express.static("public"));

// GET all users
app.get("/getUsers", async (req, res) => {
    await client.connect();
    console.log("Connected to MongoDB");

    const db = client.db("apnacollege-db");
    const data = await db.collection("users").find({}).toArray();

    client.close();
    res.send(data);
});

// POST new user
app.post("/addUser", async (req, res) => {
    const userObj = req.body;
    await client.connect();
    console.log("Connected to MongoDB");

    const db = client.db("apnacollege-db");
    const result = await db.collection("users").insertOne(userObj);

    client.close();
    res.send(result);
});

// Start server
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
