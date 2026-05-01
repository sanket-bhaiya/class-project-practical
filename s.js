const express = require('express');
const mongoose = require('mongoose');
const shortId = require('shortid');

const app = express();
app.use(express.json());

mongoose.connect('mongodb://localhost:3000/urlshortener', {
  useNewUrlParser: true,
  useUnifiedTopology: true
})
const urlSchema = new mongoose.Schema({
  shortId: { type: String, unique: true },
  longUrl: String,
  accessCount: { type: Number, default: 0 }
});
const Url = mongoose.model('Url', urlSchema);
app.post('/shorturl', async (req, res) => {
  const { longUrl } = req.body;
  const short;)