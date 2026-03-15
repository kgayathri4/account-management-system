import supabase from "../config/supabaseClient.js"
import bcrypt from "bcryptjs"
import jwt from "jsonwebtoken"


export const signupUser = async (req,res)=>{

 try{

  const {name,email,password} = req.body

  if(!name || !email || !password){
   return res.status(400).json({error:"All fields required"})
  }

  const hashedPassword = await bcrypt.hash(password,10)

  const {data,error} = await supabase
   .from("users")
   .insert([
    {
     name,
     email,
     password:hashedPassword,
     balance:10000
    }
   ])

  if(error){
   return res.status(400).json({error:error.message})
  }

  res.json({message:"Signup successful"})

 }catch(err){

  res.status(500).json({error:err.message})

 }

}


export const loginUser = async (req, res) => {

 try {

  const { name, email, password } = req.body

  // Check if user exists
  const { data: user, error } = await supabase
   .from("users")
   .select("*")
   .eq("email", email)
   .single()

  // If user does NOT exist → create account
  if (!user) {

   const hashedPassword = await bcrypt.hash(password, 10)

   const { data: newUser, error: insertError } = await supabase
    .from("users")
    .insert([
      {
        name: name || email.split("@")[0],
        email,
        password: hashedPassword,
        balance: 10000
      }
    ])
    .select()
    .single()

   if (insertError) {
    return res.status(400).json({ error: insertError.message })
   }

   const token = jwt.sign(
    { id: newUser.id },
    process.env.JWT_SECRET,
    { expiresIn: "1h" }
   )

   return res.json({
    message: "New user created and logged in",
    token,
    user: newUser
   })
  }

  // If user exists → check password
  const validPassword = await bcrypt.compare(password, user.password)

  if (!validPassword) {
   return res.status(401).json({ message: "Invalid password" })
  }

  const token = jwt.sign(
   { id: user.id },
   process.env.JWT_SECRET,
   { expiresIn: "1h" }
  )

  res.json({
   message: "Login successful",
   token,
   user
  })

 } catch (err) {

  res.status(500).json({ error: err.message })

 }

}
