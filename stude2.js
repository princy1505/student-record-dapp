const express = require("express");
const Web3 = require("web3");
const path = require("path");
const fs = require("fs");

const app = express();
app.use(express.json());

// Ganache se connect
const web3 = new Web3("http://127.0.0.1:7545");

// ABI load karo (Remix se ABI copy karke abi.json me dalna)
const contractABI = JSON.parse(fs.readFileSync("abi2.json", "utf-8"));
const contractAddress = "0xf5e64df938d7F62Bb5F2A4F11368b1668860cB89"; // Remix se copy karna

const contract = new web3.eth.Contract(contractABI, contractAddress);

// Ganache ka ek account
const account = "0x1F8e22646C88893909D3187dC5373295f96cfe95"; // Ganache ke Accounts me se ek copy karna

// stude2.html serve karna
app.use(express.static(path.join(__dirname, "public")));

// app.get("/stude2", (req, res) => {
//   res.sendFile(path.join(__dirname, "public", "stude2.html"));
// });
// ye file me bootstap me design bhi add ki hai
// app.get("/stude2", (req, res) => {
//   res.sendFile(path.join(__dirname, "public", "stude2design.html"));
// });
app.get("/stude2", (req, res) => {
  res.sendFile(path.join(__dirname, "public", "stude2final.html"));
});

// ✅ Add student
app.post("/stude2/add-student", async (req, res) => {
  const { fname, lname, mono, dob, marks } = req.body;

  try {
    await contract.methods
      .addStudent(fname, lname, mono, dob, marks)
      .send({ from: account, gas: 3000000 });

    res.json({ msg: "Student added successfully!" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ✅ Get all students
app.get("/stude2/get-students", async (req, res) => {
  try {
    const students = await contract.methods.getAllStudents().call();
    res.json(students);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

const PORT = 3010; // dusra port taaki clash na ho
app.listen(PORT, () => {
  console.log(`🚀 Student server running at http://localhost:${PORT}/stude2`);
});

/*
| Line                                       | Function               | Purpose                                      |
| ------------------------------------------ | ---------------------- | -------------------------------------------- |
| `new Web3(...)`                            | Connects to blockchain | Lets JS communicate with Ganache             |
| `new web3.eth.Contract(ABI, address)`      | Loads contract         | Allows JS to call smart contract functions   |
| `contract.methods.addStudent(...).send()`  | Add student            | Writes to blockchain, costs gas              |
| `contract.methods.getAllStudents().call()` | Get students           | Reads data from blockchain, no gas           |
| `account`                                  | Transaction sender     | Signs transactions, needed for state changes |

.send() → write → costs gas → modifies blockchain.
.call() → read → free → no modification.

*/