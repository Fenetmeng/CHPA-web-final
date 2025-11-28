const fs = require('fs');
const path = require('path');
const dataPath = path.join(__dirname, '..', 'data', 'books.json');
function readData() { return JSON.parse(fs.readFileSync(dataPath, 'utf8')); }
function writeData(d) { fs.writeFileSync(dataPath, JSON.stringify(d, null, 2)); }
exports.list = (req, res) => { res.json(readData()); };
exports.getById = (req, res) => { const books = readData(); const book = books.find(b => b.id === parseInt(req.params.id)); if (!book) return res.status(404).json({ message: 'Not found' }); res.json(book); };
exports.create = (req, res) => { const books = readData(); const nextId = books.length ? Math.max(...books.map(b=>b.id)) + 1 : 1; const book = { id: nextId, title: req.body.title || 'Untitled', author: req.body.author || '' }; books.push(book); writeData(books); res.status(201).json(book); };
exports.update = (req, res) => { const books = readData(); const idx = books.findIndex(b => b.id === parseInt(req.params.id)); if (idx === -1) return res.status(404).json({ message: 'Not found' }); books[idx] = { ...books[idx], ...req.body }; writeData(books); res.json(books[idx]); };
exports.remove = (req, res) => { let books = readData(); const idx = books.findIndex(b => b.id === parseInt(req.params.id)); if (idx === -1) return res.status(404).json({ message: 'Not found' }); const removed = books.splice(idx, 1); writeData(books); res.json({ removed: removed[0] }); };
