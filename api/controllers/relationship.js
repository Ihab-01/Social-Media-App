import { db } from "../connect.js";
import jwt from "jsonwebtoken";

export const getRelationships = (req, res) => {
  const q = "SELECT followerUserId FROM relationships WHERE followedUserId = ?";

  db.query(q, [req.query.followedUserId], (err, data) => {
    if (err) {
      console.error(err);
      return res.status(500).json("Database error.");
    }
    return res.status(200).json(data.map((r) => r.followerUserId));
  });
};

export const addRelationship = (req, res) => {
  const token = req.cookies.accessToken;
  if (!token) return res.status(401).json("Not logged in!");

  jwt.verify(token, process.env.JWT_SECRET, (err, userInfo) => {
    if (err) return res.status(403).json("Token is not valid!");

    const q = "INSERT INTO relationships (`followerUserId`, `followedUserId`) VALUES (?)";

    db.query(q, [[userInfo.id, req.body.userId]], (err) => {
      if (err) {
        console.error(err);
        return res.status(500).json("Database error.");
      }
      return res.status(200).json("Following.");
    });
  });
};

export const deleteRelationship = (req, res) => {
  const token = req.cookies.accessToken;
  if (!token) return res.status(401).json("Not logged in!");

  jwt.verify(token, process.env.JWT_SECRET, (err, userInfo) => {
    if (err) return res.status(403).json("Token is not valid!");

    const q = "DELETE FROM relationships WHERE followerUserId = ? AND followedUserId = ?";

    db.query(q, [userInfo.id, req.query.userId], (err) => {
      if (err) {
        console.error(err);
        return res.status(500).json("Database error.");
      }
      return res.status(200).json("Unfollowed.");
    });
  });
};