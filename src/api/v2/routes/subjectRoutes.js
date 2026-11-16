import express from "express";
import stableSubjectRoutes from "../../v1/routes/subjectRoutes.js";
import authenticate from "../../../middlewares/auth.js";
import authorize, { isAdmin } from "../../../middlewares/authorize.js";

const router = express.Router();

router.use((req, res, next) => {
  if (req.method === "POST" || req.method === "PATCH") {
    return authenticate(req, res, (error) => {
      if (error) return next(error);
      return authorize("PROFESSOR", "ADMIN")(req, res, next);
    });
  }

  if (req.method === "DELETE") {
    return authenticate(req, res, (error) => {
      if (error) return next(error);
      return isAdmin(req, res, next);
    });
  }

  return next();
});

router.use("/", stableSubjectRoutes);

export default router;