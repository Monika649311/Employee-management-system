const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const app = express();
const PORT = 5000;
app.use(express.json());
app.use(cors());

mongoose.connect('mongodb://localhost:27017/Company', {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
.then(() => console.log('Connected to MongoDB'))
.catch(err => console.error('MongoDB connection error:', err));

// Schema Definition
const employeeSchema = new mongoose.Schema({
  empNo: { type: Number, required: true },
  empName: { type: String, required: true },
  empSal: { type: Number, required: true }
}, {
  versionKey: false,
  timestamps: false
});

const Employee = mongoose.model('Employee', employeeSchema);

// POST API Route
app.post('/api/employees', async (req, res) => {
  try {
    const { empNo, empName, empSal } = req.body;
    // Validate data
    if (!empNo || !empName || !empSal) {
      return res.status(400).json({ message: 'All fields are required.' });
    }
    const newEmp = new Employee({
      empNo: Number(empNo),
      empName: empName.trim(),
      empSal: Number(empSal),
    });
    await newEmp.save();
    res.status(201).json({ message: '✅ Employee added successfully!' });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// DELETE API Route
app.delete('/api/employees/:id', async (req, res) => {
  try {
    const id = Number(req.params.id); 
    const result = await Employee.deleteOne({ empNo: id });
    if (result.deletedCount === 0) {
      return res.status(404).json({ message: 'No employee found with this ID.' });
    }
    res.json({ message: 'Employee deleted successfully.' });
  } 
  catch (error) {
    res.status(500).json({ message: 'Server error: ' + error.message });
  }
});

// Find Employee by empNo
app.get('/api/employees/:id', async (req, res) => {
  try {
    const id = Number(req.params.id);
    const employee = await Employee.findOne({ empNo: id });
    if (!employee) {
      return res.status(404).json({ message: 'Employee not found.' });
    }
    res.json(employee);
  } catch (error) {
    res.status(500).json({ message: 'Server error: ' + error.message });
  }
});

// UPDATE API Route
app.put('/api/employees/:id', async (req, res) => {
  try {
    const id = Number(req.params.id);
    const { empNo, empName, empSal } = req.body;
    if (!empNo || !empName || !empSal) {
      return res.status(400).json({ message: 'All fields are required.' });
    }
    const updatedEmp = await Employee.findOneAndUpdate(
      { empNo: id },
      {
        empNo: Number(empNo),       
        empName: empName.trim(),    
        empSal: Number(empSal)      
      },
     { new: true }
    );
    if (!updatedEmp) {
      return res.status(404).json({ message: 'No employee found with this ID.' });
    }
    res.json({
      message: 'Employee updated successfully!',
      employee: updatedEmp
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error: ' + error.message });
  }
});

// Start Server
app.listen(PORT, () => {
  console.log(`Server is running at: http://localhost:${PORT}`);
});