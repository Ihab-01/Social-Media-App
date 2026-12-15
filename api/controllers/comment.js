import moment from "moment";
import { db } from "../connect.js";
import jwt from "jsonwebtoken";

export const getComments = (req, res) => {
  const token = req.cookies.accessToken;
  if (!token) return res.status(401).json("Not logged in!");

  jwt.verify(token, process.env.JWT_SECRET, (err) => {
    if (err) return res.status(403).json("Token is not valid!");

    const q = `
      SELECT c.*, u.name, u.profilePic
      FROM comments AS c
      JOIN users AS u ON u.id = c.userId
      WHERE c.postId = ?
      ORDER BY c.createdAt DESC`;

    db.query(q, [req.query.postId], (err, data) => {
      if (err) {
        console.error(err);
        return res.status(500).json("Database error.");
      }
      return res.status(200).json(data);
    });
  });
};

export const addComment = (req, res) => {
  const token = req.cookies.accessToken;
  if (!token) return res.status(401).json("Not logged in!");

  jwt.verify(token, process.env.JWT_SECRET, (err, userInfo) => {
    if (err) return res.status(403).json("Token is not valid!");

    const q = "INSERT INTO comments (`desc`, `createdAt` ,`userId`, `postId`) VALUES (?)";
    const values = [
        req.body.desc,
        moment(Date.now()).format("YYYY-MM-DD HH:mm:ss"),
        userInfo.id,
        req.body.postId];

    db.query(q, [values], (err) => {
      if (err) {
        console.error(err);
        return res.status(500).json("Database error.");
      }
      return res.status(200).json("Comment has been created.");
    });
  });
};