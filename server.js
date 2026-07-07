//console.log("my name is ");
//const professional = require("./data/professional");
//console.log(professional);
//const express = require("express");
//  //package
// // File: server.js
const express = require("express");
const app = express();
app.use(express.json());
const professional = require("./data/professional");
//normal rewuest only
app.get("/api/professional", (req, res) => {
  res.status(200).json(professional);
});

//get the info by id
app.get("/api/professional/:id", (req, res) => {
  const id = req.params.id;
  const idInNum = parseInt(id);
  const found = professional.find((ptm) => ptm.id == idInNum);
  if (found == undefined) {
    res.status(404).json({ message: " 404 not found" });
  }
  res.status(200).json(found);
});

// send request to post or push
app.post("/api/professional", (req, res) => {
  const name = req.body.name;
  const category = req.body.category;

  if (name === undefined || category === undefined) {
    return res.status(400).json({ message: "Name and category are required" });
  }
  const newProfessional = {
    id: professional.length + 1,
    name: name,
    category: category,
  };
  professional.push(newProfessional);
  res.status(201).json(newProfessional);
});

app.delete("/api/professional/:id", (req, res) => {
  const id = parseInt(req.params.id);

  const index = professional.findIndex((p) => p.id === id);

  if (index === -1) {
    return res.status(404).json({
      message: "Professional not found",
    });
  }

  professional.splice(index, 1);

  res.status(200).json({
    message: "Professional deleted successfully",
  });
});
app.put("/api/professional/:id", (req, res) => {
  const id = req.params.id;
  const name = req.body.name;
  const category = req.body.category;
  const idInNumber = parseInt(id);
  const professionalToUpdate = professional.find((p) => p.id === idInNumber);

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
const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Server live on port ${PORT}`);
});
