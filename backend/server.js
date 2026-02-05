require('dotenv').config();

const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(cors());

// Kết nối MongoDB
const MONGO_URI = process.env.MONGO_URI

mongoose.connect(MONGO_URI, {
    dbName: process.env.DB_NAME 
  })
  .then(() => console.log('✅ Đã kết nối MongoDB'))
  .catch(err => console.error('❌ Lỗi kết nối MongoDB:', err));

// Định nghĩa Database Schema
const MessageSchema = new mongoose.Schema({
  name: String,
  content: String,
  createdAt: { type: Date, default: Date.now }
});
const Message = mongoose.model('Message', MessageSchema);

// Lấy danh sách tin nhắn
app.get('/api/messages', async (req, res) => {
  try {
    const messages = await Message.find().sort({ createdAt: -1 }); // Mới nhất lên đầu
    res.json(messages);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Gửi tin nhắn mới
app.post('/api/messages', async (req, res) => {
  try {
    const newMessage = new Message(req.body);
    await newMessage.save();
    res.json(newMessage);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Cấu hình để phục vụ React Frontend (Sau khi build)
app.use(express.static(path.join(__dirname, '../frontend/dist')));

// Bất kỳ đường dẫn nào không phải API sẽ trả về file index.html của React
app.get(/.*/, (req, res) => {
  res.sendFile(path.join(__dirname, '../frontend/dist', 'index.html'));
});

// Khởi động server
app.listen(PORT, () => {
  console.log(`🚀 Server đang chạy tại http://localhost:${PORT}`);
});