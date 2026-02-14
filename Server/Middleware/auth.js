import jwt from "jsonwebtoken";

const auth = (req, res, next) => {
  //Autorization header: Bearer <JWT_TOKEN>

  try {
    //* JWT contains 3 parts: Header (before decoding):
    //~             {
    //~         "alg": "HS256",
    //~         "typ": "JWT"
    //~           }

    //* payload --> actual data
    //* Signature --->to the combination of the encoded header and payload. The signature ensures that the token hasn't been tampered with and that it was indeed created by the entity that holds the secret or private key.

    const token = req.headers.authorization.split(" ")[1];
    let decodedata = jwt.verify(token, process.env.JWT_SECRET);

    req.userid = decodedata?.id;
    next();
  } catch (error) {
    res.status(400).json("invalid credentials");
  }
};

export default auth;
