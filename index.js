import express from "express";
const app = express();
const PORT = 3000;
// Configura o EJS como motor de views
app.set("view engine", "ejs");
// pasta onde ficam os arquivos .ejs
app.set("views", "./views"); 
app.get("/", (req, res) => {
  res.render("index");
});

app.listen(PORT, () => {
    console.log(`Servidor rodando em http://localhost:${PORT}`)
})