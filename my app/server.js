const { MongoClient, ServerApiVersion } = require('mongodb');

// మీ MongoDB Atlas పాస్‌వర్డ్‌ను ఇక్కడ చేర్చండి
const uri = "mongodb+srv://appdevelopergana_db_user:YOUR_PASSWORD@cluster0.pk1fn6h.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0";

const client = new MongoClient(uri, {
  serverApi: {
      version: ServerApiVersion.v1,
          strict: true,
              deprecationErrors: true,
                }
                });

                async function run() {
                  try {
                      // MongoDB Atlasకు కనెక్ట్ అవ్వండి
                          await client.connect();

                              // కనెక్షన్‌ను టెస్ట్ చేయండి
                                  await client.db("admin").command({ ping: 1 });
                                      console.log("MongoDB Atlasకు విజయవంతంగా కనెక్ట్ అయ్యారు!");
                                        } finally {
                                            // కనెక్షన్‌ను క్లోజ్ చేయండి
                                                await client.close();
                                                  }
                                                  }

                                                  run().catch(console.dir);
                                                  