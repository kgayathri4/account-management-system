import supabase from "../config/supabaseClient.js"
import bcrypt from "bcryptjs"
import jwt from "jsonwebtoken"

export const loginUser = async (req, res) => {

 try {

  const { name, email, password } = req.body

  // Check if user already exists
  const { data: existingUser, error } = await supabase
    .from("users")
    .select("*")
    .eq("email", email)
    .maybeSingle()

  // If user does NOT exist → create one
  if (!existingUser) {

    const hashedPassword = await bcrypt.hash(password, 10)

    const { data: newUser, error: insertError } = await supabase
      .from("users")
      .insert([
        {
          name: name || email.split("@")[0],
          email: email,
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
      message: "New user created",
      token,
      user: newUser
    })
  }

  // User exists → verify password
  const validPassword = await bcrypt.compare(password, existingUser.password)

  if (!validPassword) {
    return res.status(401).json({ message: "Invalid password" })
  }

  const token = jwt.sign(
    { id: existingUser.id },
    process.env.JWT_SECRET,
    { expiresIn: "1h" }
  )

  res.json({
    message: "Login successful",
    token,
    user: existingUser
  })

 } catch (err) {

  console.error(err)
  res.status(500).json({ error: err.message })

 }

}

export const getBalance = async (req,res)=>{

 try{

  const userId = req.user.id

  const {data,error} = await supabase
   .from("users")
   .select("balance")
   .eq("id",userId)
   .single()

  if(error){
   return res.status(400).json({error:error.message})
  }

  res.json(data)

 }catch(err){
  res.status(500).json({error:err.message})
 }

}


export const getStatement = async (req,res)=>{

 try{

  const userId = req.user.id

  const {data,error} = await supabase
   .from("transactions")
   .select("*")
   .or(`sender_id.eq.${userId},receiver_id.eq.${userId}`)
   .order("created_at",{ascending:false})

  if(error){
   return res.status(400).json({error:error.message})
  }

  res.json(data)

 }catch(err){
  res.status(500).json({error:err.message})
 }

}

export const transferMoney = async (req,res)=>{

 try{

  const {receiverEmail, amount} = req.body
  const senderId = req.user.id

  // get receiver
  const {data:receiver} = await supabase
   .from("users")
   .select("*")
   .eq("email",receiverEmail)
   .single()

  if(!receiver){
   return res.status(404).json({message:"Receiver not found"})
  }

  res.json({message:"Transfer API working"})

 }catch(err){
  res.status(500).json({error:err.message})
 }

}

export const getProfile = async (req, res) => {
  try {

    const userId = req.user.id

    const { data, error } = await supabase
      .from("users")
      .select("name,email,balance,created_at")
      .eq("id", userId)
      .single()

    if (error) {
      return res.status(400).json({ error: error.message })
    }

    res.json(data)

  } catch (err) {
    res.status(500).json({ error: err.message })
  }
}