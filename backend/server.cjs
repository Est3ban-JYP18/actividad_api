const express = require("express");
const axios = require("axios");
const cors = require("cors");
const dotenv = require("dotenv");

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

const PORT = 3000;

// ===============================
// FUNCIÓN PARA OBTENER TOKEN
// ===============================
async function getAccessToken() {
  try {
    const response = await axios({
      method: "post",
      url: "https://api-m.sandbox.paypal.com/v1/oauth2/token",
      auth: {
        username: process.env.PAYPAL_CLIENT_ID,
        password: process.env.PAYPAL_SECRET,
      },
      headers: {
        "Content-Type": "application/x-www-form-urlencoded",
      },
      data: "grant_type=client_credentials",
    });

    return response.data.access_token;
  } catch (error) {
    console.log("Error obteniendo token:", error.response?.data || error.message);
    throw error;
  }
}

// ===============================
// RUTA INICIO
// ===============================
app.get("/", (req, res) => {
  res.json({
    mensaje: "API PayPal funcionando correctamente",
  });
});

// ===============================
// POST CREAR ORDEN
// ===============================
app.post("/create-order", async (req, res) => {
  try {
    const token = await getAccessToken();

    const response = await axios.post(
      "https://api-m.sandbox.paypal.com/v2/checkout/orders",
      {
        intent: "CAPTURE",
        purchase_units: [
          {
            amount: {
              currency_code: "USD",
              value: "10.00",
            },
          },
        ],
      },
      {
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
      }
    );

    res.status(201).json(response.data);
  } catch (error) {
    res.status(500).json({
      error: "Error creando orden",
      detalle: error.response?.data || error.message,
    });
  }
});

// ===============================
// GET CONSULTAR ORDEN
// ===============================
app.get("/order/:id", async (req, res) => {
  try {
    const token = await getAccessToken();
    const orderId = req.params.id;

    const response = await axios.get(
      `https://api-m.sandbox.paypal.com/v2/checkout/orders/${orderId}`,
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );

    res.json(response.data);
  } catch (error) {
    res.status(500).json({
      error: "Error consultando orden",
      detalle: error.response?.data || error.message,
    });
  }
});

// ===============================
// INICIAR SERVIDOR
// ===============================
app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});