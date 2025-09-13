import User from '../model/userModel.js';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';

const generateToken = (id) => jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: '7d' });

export const register = async (req, res) => {
  const { name, email, password, role } = req.body;
  try {
    const exists = await User.findOne({ email });
    if (exists) return res.status(200).json({success:false, message: 'User already exists' });

    const salt = await bcrypt.genSalt(10);
    const passwordHash = await bcrypt.hash(password, salt);

    const user = await User.create({ name, email, password:passwordHash, role: role || 'user' });
    res.status(201).json({
      success:true,
      user:{
      id: user._id,
      name: user.name,
      email: user.email,
      role: user.role,
            },
      token: generateToken(user._id),
      message:"Registered successfully !!",
      user:user
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({success:false, message: 'Server error' });
  }
};

export const login = async (req, res) => {
  const { email, password } = req.body;
  try {
    const user = await User.findOne({ email });
    if (!user) return res.status(200).json({success:false,  message: 'User not Found' });
    const isMatch = await bcrypt.compare(password,user.password);
    if (!isMatch) return res.status(400).json({success:false, message: 'Invalid credentials' });


    res.json({
      success:true,
      user:{
id: user._id,
      name: user.name,
      email: user.email,
      role: user.role,
      },
      
      token: generateToken(user._id),
      message:"Logged in successfully !!"
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({success:false, message: 'Server error' });
  }
};



export const checkAuth = async(req, res)=>{
  try {
    const user = req.user;
    res.json({success:true, user:user})
  } catch (error) {
    console.log("error in check auth ", error)
  }
}

export const getAllUser = async(req,res)=>{
  try {
    const users = await User.find().sort({createdAt:-1})
    res.json({success:true, users})
  } catch (error) {
    console.log("error in getAllUser", error)
  }
}

export const getUserById = async (req, res) => {
  try {
    const userId = req.params.id;

    const user = await User.findById(userId);

    if (!user) {
      return res.status(404).json({ success: false, message: "User not found" });
    }

    res.json({ success: true, user }); 
  } catch (error) {
    console.log("Error in getUserById:", error);
    res.status(500).json({ success: false, message: "Server error" });
  }
};
