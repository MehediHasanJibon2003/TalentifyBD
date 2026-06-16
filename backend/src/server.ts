import http from 'http';
import app from './app';
import { connectDB } from './config/db';
import { Server } from 'socket.io';
import dotenv from 'dotenv';

dotenv.config();

const PORT = process.env.PORT || 5000;

// Create HTTP server
const server = http.createServer(app);

// Setup Socket.io
export const io = new Server(server, {
    cors: {
        origin: ['http://localhost:5173', 'http://localhost:3000'],
        credentials: true
    }
});

io.on('connection', (socket) => {
    console.log('🔗 A user connected:', socket.id);
    socket.on('disconnect', () => {
        console.log('🔴 User disconnected:', socket.id);
    });
});

// Initialize Database & Server
const startServer = async () => {
    await connectDB();
    server.listen(PORT, () => {
        console.log(`🚀 Server is running on http://localhost:${PORT}`);
    });
};

startServer();
