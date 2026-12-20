import { db } from '../connect.js';

export const getUser = (req,res)=>{
    const userId = req.params.userId;
    const q = "SELECT * FROM users WHERE id=?";

    db.query(q, [req.params.userId], (err, data) => {
    if (err) {
      console.error(err);
      return res.status(500).json("Database error.");
    }
    if (data.length === 0) return res.status(404).json("User not found.");
        const { password, ...info } = data[0];
        return res.json(info);
    })
}