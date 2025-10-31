import { Db, MongoClient } from "mongodb";


let client: MongoClient;
let dB: Db;
const dbName = "BasePrueba";

export const connectMongoDB = async (): Promise<void> => {
  try {
    const mongoUrl = "mongodb+srv://Nico1:Prueba@basebackend.mwb9ctv.mongodb.net/?appName=BaseBackend"

    client = new MongoClient(mongoUrl);
    await client.connect();
    dB = client.db(dbName);
    console.log("Connected to mongodb at db " + dbName);
  } catch (error) {
    console.log("Error mongo: ", error);
  }
};

export const getDb = ():Db => dB;