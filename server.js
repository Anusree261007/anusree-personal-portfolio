const express = require("express");
const path = require("path");
const fs = require("fs");
const app = express();
const PORT = process.env.PORT || 3000;
const DATA_FILE = path.join(__dirname, "messages.json");
app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));
function readMessages() {
  try { return JSON.parse(fs.readFileSync(DATA_FILE, "utf8")); }
  catch (e) { if (e.code === "ENOENT") return []; throw e; }
}
app.get("/api/health", (_req,res) => res.json({status:"ok",message:"Portfolio API is running"}));
app.post("/api/contact", (req,res) => {
  const {name,email,message} = req.body || {};
  if (!name || !email || !message) return res.status(400).json({error:"Please complete all fields."});
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(email).trim())) return res.status(400).json({error:"Please enter a valid email address."});
  if (String(message).length > 2000) return res.status(400).json({error:"Message must be 2000 characters or fewer."});
  const messages = readMessages();
  const entry = {id: messages.length ? messages[messages.length-1].id+1 : 1, name:String(name).trim(), email:String(email).trim(), message:String(message).trim(), created_at:new Date().toISOString()};
  messages.push(entry);
  fs.writeFileSync(DATA_FILE, JSON.stringify(messages,null,2), "utf8");
  res.status(201).json({success:true,id:entry.id,message:"Thanks! Your message has been saved."});
});
app.listen(PORT, () => console.log(`Portfolio running at http://localhost:${PORT}`));
