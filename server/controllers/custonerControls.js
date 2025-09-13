import Customer from '../model/customer.js';
import Lead from '../model/leads.js';

// Create customer
export const createCustomer = async (req, res) => {
  try {
    const { name, email, phone, company } = req.body;
    const ownerId = req.user._id;
    const customer = await Customer.create({ name, email, phone, company, ownerId });
    res.status(201).json({success:true, message:"Customer created successfully" , customer});
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
};

// List customers 
export const listCustomers = async (req, res) => {
  try {
    const customers = await Customer.find().sort({ createdAt: -1 }).populate("ownerId", "name email role");
    res.json({success:true, customers });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
};

// Get customer 
export const getCustomer = async (req, res) => {
  try {
    const customer = await Customer.findById(req.params.id).populate("ownerId", "name email");
    if (!customer) return res.status(404).json({ message: 'Customer not found' });

    

    const leads = await Lead.find({ customerId: customer._id }).sort({ createdAt: -1 });
    res.json({ customer, leads });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
};

// Update customer
export const updateCustomer = async (req, res) => {
  try {
    const customer = await Customer.findById(req.params.id);
    if (!customer) return res.status(404).json({ message: 'Customer not found' });

    if (req.user.role !== 'admin' && customer.ownerId.toString() !== req.user._id.toString())
      return res.status(403).json({ message: 'Forbidden' });

    const { name, email, phone, company } = req.body;
    customer.name = name ?? customer.name;
    customer.email = email ?? customer.email;
    customer.phone = phone ?? customer.phone;
    customer.company = company ?? customer.company;
    await customer.save();
    res.json(customer);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
};

// Delete customer 
export const deleteCustomer = async (req, res) => {
  try {
    const customer = await Customer.findById(req.params.id);
    if (!customer) return res.status(404).json({ message: 'Customer not found' });

    

    await Lead.deleteMany({ customerId: customer._id });
    await customer.deleteOne();
    res.json({ message: 'Customer and leads deleted' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
};


