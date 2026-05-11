const express = require("express");
const cors = require("cors");
const morgan = require("morgan");
const productRoutes = require("./routes/productRoutes");
const stockRoutes = require("./routes/stockRoutes");
const historyRoutes = require("./routes/historyRoutes");
const { errorHandler, notFoundHandler } = require("./middlewares/errorHandler");

const app = express();

app.use(cors({ origin: process.env.CORS_ORIGIN || "*" }));
app.use(express.json({ limit: "1mb" }));
app.use(morgan(process.env.NODE_ENV === "production" ? "combined" : "dev"));

app.get("/health", (_req, res) => {
  res.json({
    ok: true,
    service: "Agritura Scanner API",
    version: "sheet-tab-auto-resolve-v1",
    configuredSheetName: (process.env.GOOGLE_SHEET_NAME || "Stock").trim(),
  });
});

app.use("/api/product", productRoutes);
app.use("/api/stock", stockRoutes);
app.use("/api/history", historyRoutes);

app.use(notFoundHandler);
app.use(errorHandler);

module.exports = app;
