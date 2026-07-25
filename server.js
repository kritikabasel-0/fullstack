//console.log("my name is ");
//const professional = require("./data/professional");
//console.log(professional);
//const express = require("express");
//  //package
// // File: server.js
const express = require("express");
const app = express(); //express package taneko
app.use(express.json());
const Professional = require("./model/professional");
//const professional = require("./data/professional");
//normal rewuest only
app.get("/api/professional", async (req, res) => {
  try {
    const KRITIKA = await Professional.find();
    res.status(200).json(KRITIKA);
  } catch (error) {}
});

//get the info by id
app.get("/api/professional/:id", async (req, res) => {
  const id = req.params.id;
  /*const idInNum = parseInt(id);
  const found = professional.find((ptm) => ptm.id == idInNum);
  if (found == undefined) {
    res.status(404).json({ message: " 404 not found" });
  }
  */
  const foundprofessional = await Professional.findById(id);
  if (!foundprofessional) {
    return res.status(404).json({ messsge: "professional not found" });
  }
  res.status(200).json(foundprofessional);
});

// send request to post or push
app.post("/api/professional", async (req, res) => {
  const name = req.body.name;
  const category = req.body.category;

  if (name === undefined || category === undefined) {
    return res.status(400).json({ message: "Name and category are required" });
  }
  /*const newProfessional = {
    id: professional.length + 1,
    name: name,
    category: category,
  };*/
  const dbmabanakoprofessional = await Professional.create({
    name: name,
    category: category,
  });
  //professional.push(newProfessional);
  res.status(201).json(dbmabanakoprofessional);
});

app.delete("/api/professional/:id", async (req, res) => {
  const id = parseInt(req.params.id);

  /* const index = professional.findIndex((p) => p.id === id);

  if (index === -1) {
    return res.status(404).json({
      message: "Professional not found",
    });
  }

  professional.splice(index, 1);
*/
  const deleteProfessional = await Professional.findByIdAndDelete(id);
  if (!deleteProfessional) {
    return res.status(404).json({ message: "professional not found" });
  }
  res.status(200).json({
    message: "Professional deleted successfully",
  });
});
//update garna ko lagi
app.put("/api/professional/:id", async (req, res) => {
  const id = req.params.id;
  const name = req.body.name;
  const category = req.body.category;
  const idInNumber = parseInt(id);
  const professionalToUpdate = await professional.find(
    (p) => p.id === idInNumber,
  );

  if (!professionalToUpdate) {
    return res.status(404).json({
      message: "Professional not found",
    });
  }

  if (!name || !category) {
    return res.status(400).json({
      message: "Name and category are required",
    });
  }

  professionalToUpdate.name = name;
  professionalToUpdate.category = category;

  res.status(200).json(professionalToUpdate);
});

require("dotenv").config(); // .env file lai use garna milne banako
// dns change gareko
const dns = require("dns");
dns.setServers(["8.8.8.8", "1.1.1.1"]);
const mongoose = require("mongoose"); //mongoose package import gareko
const professional = require("./model/professional");
//promise
//mongoose sanga connect garera connect gareko
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("Connected to MongoDB")) //conection sucess vayo vani chalxa
  .catch((error) => console.error("MongoDB connection error:", error)); //natra yo chalxa
console.log("Secret Loaded: " + process.env.JWT_SECRET);

//post ko code same but object call gareko
const authController = require("./controller/authController");
app.post("/api/register", authController.register);
app.post("/api/login", authController.login);

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Server live on port ${PORT}`);
});
//object??
//json
//orm , odm

//port forwarding

//nat??
// the required things like express, mongoose, and dotenv are imported and configured. The server is set up to handle various HTTP requests (GET, POST, DELETE, PUT) for managing professional data. The MongoDB connection is established using Mongoose, and the server listens on port 3000 for incoming requests.
