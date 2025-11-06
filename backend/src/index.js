import express from 'express';
import dotenv from 'dotenv'

import userRoutes from '/routes/user.route.js';
dotenv.config();

const app = express();
const PORT = process.env.PORT;  

app.use("/api/users", userRoutes);
app.use("api/auth", authRoutes);
app.use("api/admin", adminRoutes);
app.use("api/song", songRoutes);
app.use("api/album", albumRoutes);
app.use("api/stats", albumStats);






app.listen(3000, () => {
    console.log('server is runninng on port 3000' + PORT);
});