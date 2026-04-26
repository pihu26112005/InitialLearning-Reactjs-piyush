const express = require('express');
const { MongoClient } = require('mongodb');
const bodyParser = require('body-parser');
const cors = require('cors');

const app = express();

app.use(bodyParser.json());
app.use(cors());

const url = 'mongodb://localhost:27017';
const client = new MongoClient(url);
const dbName = 'PassWorld'; 
client.connect();

// foe home page 
app.get('/', async (req, res) => {
    const db = client.db(dbName);
    const collection = db.collection('passwords');
    const findresult = await collection.find({}).toArray();
    res.json(findresult);
    }
);

// for adding password
app.post('/', async (req, res) => {
    const item = req.body;
    const db = client.db(dbName);
    const collection = db.collection('passwords');
    const findresult = await collection.insertOne(item);
    res.status(200).send();
    }
);

// for deleting password
app.delete('/', async (req, res) => {
    const item = req.body;
    const db = client.db(dbName);
    const collection = db.collection('passwords'); 
    const findresult = await collection.deleteOne({id: item.id});
    res.status(200).send();
});


app.listen(3000, () => {
    console.log('Server is running on port 3000');
    }
);