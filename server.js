const app = require("./app");
const { mongoConnection } = require("./database/configuration");
require("dotenv").config();

mongoConnection();

const PORT = process.env.PORT || 3000;
app.set("port", PORT);

app.listen(PORT, () => {
  console.log(`Server on port: ${PORT}`);
  console.log("environment:", process.env.NODE_ENV);
  console.log("Endpoint:", `http://localhost:${PORT}/clientes`);
});


