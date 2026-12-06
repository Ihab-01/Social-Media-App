import express from 'express';
import authRoutes from './routes/auth.js'
import userRoutes from './routes/users.js'
import postRoutes from './routes/posts.js'
import commentRoutes from './routes/comments.js'
import likeRouts from './routes/likes.js'
import cookieParser from 'cookie-parser';
import cors from 'cors';
import "dotenv/config";

const app = express()

app.use((req,res,next)=>{
    res.header('Access-Control-Allow-Credentials', true)
    next()
})
app.use(cors({ origin: process.env.CLIENT_URL || "http://localhost:3000",
    credentials: true }));
app.use(express.json());
app.use(cookieParser());

app.use('/api/auth', authRoutes)
app.use('/api/users', userRoutes)
app.use('/api/posts', postRoutes)
app.use('/api/comments', commentRoutes)
app.use('/api/likes', likeRouts)

app.listen(8800, ()=>{
    console.log('API working!');
})