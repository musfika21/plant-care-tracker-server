require('dotenv').config();
const express = require('express');
const { MongoClient, ServerApiVersion, ObjectId } = require('mongodb');
const cors = require('cors');
const app = express();
const port = process.env.PORT | 3000;

// middlewares
app.use(cors());
app.use(express.json());

const uri = `mongodb+srv://${process.env.DB_USER}:${process.env.DB_PASS}@cluster0.upkmpyu.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0`;



const client = new MongoClient(uri, {
  serverApi: {
    version: ServerApiVersion.v1,
    strict: true,
    deprecationErrors: true,
  }
});


async function run() {
  try {
    // await client.connect();

    // Data Collections in database
    const plantCollection = client.db('plantDB').collection('plants');

    // get the plants in the server
    app.get('/plants', async(req, res) =>{
      const result = await plantCollection.find().toArray();
      res.send(result);

    })

    // get plants by specific user
    app.get('/allPlants', async(req, res) =>{
      const careLevel = req.query.careLevel;    
      let query = {}    
      if(careLevel){
        query.careLevel = careLevel
      }
      const result  = await plantCollection.find(query).toArray();
      res.send(result)
    })

    // my added plants in the database
    app.get('/myPlants', async(req, res) =>{
      // const userEmail = req.query.email;
      const query = {userEmail: req.query.email}
      const result  = await plantCollection.find(query).toArray();
      res.send(result)

    })

    // single plant details get 
    app.get('/plants/:id', async(req, res) =>{
      const id = req.params.id;
      const query = { _id: new ObjectId(id)}
      const result = await plantCollection.findOne(query);
      res.send(result);
    })

    // send plants data in the database (CREATE)
    app.post('/plants', async(req, res) =>{
      const newPlant = req.body;
      console.log(newPlant);
      const result = await plantCollection.insertOne(newPlant);
      res.send(result);
    });

    // updata plants data in the data base
     app.put('/plants/:id', async(req, res) =>{
      const id = req.params.id;
      console.log(id)
      const filter = {_id: new ObjectId(id)};
      const options = { upsert: true};
      const updatedPlant = req.body;
      const updatedDoc = {
        $set: updatedPlant
      }
      
      const result = await plantCollection.updateOne(filter, updatedDoc, options);
      res.send(result);

    })

     // Delete plants data from the database
      app.delete('/plants/:id', async(req, res) =>{
        const id  = req.params.id;
        const query = {_id: new ObjectId(id)};
        const result = await plantCollection.deleteOne(query);
        res.send(result);
      })

    // await client.db("admin").command({ ping: 1 });
    console.log("Pinged your deployment. You successfully connected to MongoDB!");
  } finally {
    
  }
}
run().catch(console.dir);



app.get('/', (req, res) => {
  res.send('PLANT TRACKER SERVER IS RUNNING')
})

app.listen(port, () => {
  console.log(`PLANT TRACKER app listening on port ${port}`)
})
