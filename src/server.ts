import express from "express";
import session from "express-session";
import path from "path";
import usuarioRoutes from "./Routes/usuarioRoutes";
import contatoRoutes from "./Routes/contatoRoutes";

const app = express();

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

app.use(express.urlencoded({ extended: true }));

app.use(session({
  secret: "gerenciador-contatos",
  resave: false,
  saveUninitialized: false
}));

app.get("/", (req, res) => {
  res.redirect("/login");
});

app.use(usuarioRoutes);
app.use(contatoRoutes);

const port = process.env.PORT || 3333;

app.listen(port, () => {
  console.log(`Servidor rodando na porta ${port}`);
});
