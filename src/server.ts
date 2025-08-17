import path from "node:path";
import express, { Request, Response, NextFunction } from "express";
import { userBaseUrl, userRoutes } from "./modules/user/user.routes";

const PORT = process.env.PORT || 4000;

const app = express();
app.use(express.json());
app.use(express.urlencoded());
app.use(
  express.static(path.join(__dirname, "public"), {
    setHeaders: (res, path) => {
      res.setHeader("cache-control", `public max-age=${60 * 60}`);
    },
  })
);

app.use(express.static(path.join(__dirname, "uploads")));

// App routes
app.use(userBaseUrl, userRoutes);

// path not found middleware
app.use((req: Request, res: Response, next: NextFunction) => {
  res.status(404).json({
    message: "Not Found",
  });
});

// error handling middleware
app.use((error: Error, req: Request, res: Response, next: NextFunction) => {
  console.error("Error:", error);
  return res.status(500).json({
    message: "Internal Server Error",
    error: error.message,
  });
});

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
