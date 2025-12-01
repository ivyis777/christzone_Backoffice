// config.js
const ENV = "production"; // or "development"

const CONFIG = {
  production: "http://52.66.129.60:8000/api",
  development: "http://localhost:3000",
};

const BASE_URL = CONFIG[ENV];
