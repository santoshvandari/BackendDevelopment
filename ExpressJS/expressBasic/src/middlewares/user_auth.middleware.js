import {validateAccessToken} from "../utils/index.js";

const verifyJWT = async (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;
    const bearerToken = authHeader?.startsWith("Bearer ")
      ? authHeader.slice(7)
      : null;

    const token = req.cookies?.access_token || bearerToken;
    if (!token) {
      throw new Error();
    }
    const decodedToken = validateAccessToken(token);
    if (!decodedToken) {
      throw new Error();
    }
    req.user = decodedToken;
    next();
  } catch (error) {
    console.log("JWT Verification Error : ", error);
    res.status(401).json({message: "Invalid Access Token"});
  }
};

export {verifyJWT};
