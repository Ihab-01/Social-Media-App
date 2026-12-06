import { db } from '../connect.js'
import jwt from 'jsonwebtoken'

export const getPosts = (req,res)=>{

    const token = req.cookies.accessToken;
    if(!token) return res.status(401).json('Not logged in!');

    jwt.verify(token, process.env.JWT_SECRET, (err, userInfo)=>{
        if(err) return res.status(403).json('Token is not valid!');

    const q = `
      SELECT p.*, u.name, u.profilePic
      FROM posts AS p
      JOIN users AS u ON u.id = p.userId
      WHERE p.userId = ?
         OR p.userId IN (
              SELECT followedUserId FROM relationships WHERE followerUserId = ?
         )
      ORDER BY p.createdAt DESC`;

    db.query(q, [userInfo.id, userInfo.id], (err, data) => {
        if (err) {
            console.error(err);
            return res.status(500).json("Database error.");
        }
        return res.status(200).json(data);
    });
    })

}