const { ObjectId } = require('mongodb');
const { getDB } = require('../data/connection');

async function getAllNotes() {
    const db = getDB();
    return await db.collection('notes')
        .find().sort({ createdAt: -1 }).toArray();
}

async function getNoteById(id) {
    const db = getDB();
    return await db.collection('notes')
        .findOne({ _id: new ObjectId(id) });
}

async function addNote(title, content) {
    const db = getDB();
    await db.collection('notes')
        .insertOne({ title, content, createdAt: new Date() });
}

async function updateNote(id, title, content) {
    const db = getDB();
    await db.collection('notes').updateOne(
        { _id: new ObjectId(id) },
        { $set: { title, content } }
    );
}

async function deleteNote(id) {
    const db = getDB();
    await db.collection('notes')
        .deleteOne({ _id: new ObjectId(id) });
}

module.exports = { getAllNotes, getNoteById, addNote, updateNote, deleteNote };
