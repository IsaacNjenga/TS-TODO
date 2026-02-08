import { Request, Response } from "express";
import User, { UserDocument } from "../models/User";
import jwt from "jsonwebtoken";

const generateTokens = (user: UserDocument) => {
  const accessToken = jwt.sign(
    { userId: user._id },
    process.env.JWT_SECRET as string,
    {
      expiresIn: "1h",
    },
  );

  return { accessToken };
};

const registerUser = async (req: Request, res: Response) => {
  try {
    const { name, email, password } = req.body;

    if (!email || !name || !password) {
      return res.status(400).json({ message: "All fields are required" });
    }
    const existingEmail = await User.findOne({ email });
    if (existingEmail) {
      return res
        .status(400)
        .json({ message: "User under this email already exists" });
    }
    const existingUsername = await User.findOne({ name });
    if (existingUsername) {
      return res
        .status(400)
        .json({ message: "User under this username already exists" });
    }

    const avatar = `https://api.dicebear.com/7.x/avataaars/png?seed=${name}`;

    await User.create({ name, email, password, avatar });

    return res
      .status(201)
      .json({ success: true, message: "User created successfully" });
  } catch (error) {
    console.error("Error creating user", error);
    return res.status(500).json({ message: "Error creating user" });
  }
};

const loginUser = async (req: Request, res: Response) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ message: "All fields are required" });
    }
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(400).json({ message: "Email address is invalid" });
    }

    const isPasswordValid = await user.comparePassword(password);
    if (!isPasswordValid) {
      return res.status(400).json({ message: "Invalid password or email" });
    }

    const { accessToken } = generateTokens(user);

    res.status(200).json({
      success: true,
      user: {
        name: user?.name,
        email: user?.email,
        avatar: user?.avatar,
        _id: user._id,
        createdAt: user.createdAt,
        updatedAt: user.updatedAt,
      },
      token: accessToken,
    });
  } catch (error) {
    console.error("Error authenticating user", error);
    return res.status(500).json({ message: "Error authenticating user" });
  }
};

export { registerUser, loginUser };
