// Switch to the mongo database
db = db.getSiblingDB('mongo');

// Create vector search index for the chonkie collection
db.chonkie.createIndex(
    { embedding: "2dsphere" },
    { name: "vector_index" }
);

print('✓ Vector index created successfully on mongo.chonkie collection');

