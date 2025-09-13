import Lead from '../model/leads.js';
import Customer from '../model/customer.js';

// Create lead 
export const createLead = async (req, res) => {
  try {
    const { title, description, status, value } = req.body;
    const customerId = req.params.customerId;
    const customer = await Customer.findById(customerId);
    if (!customer) return res.status(404).json({ message: 'Customer not found' });
    const lead = await Lead.create({ customerId, title, description, status, value });
    res.status(201).json(lead);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
};

export const listLeads = async (req, res) => {
  try {
    const { customerId } = req.params;
    const filter = { customerId };

    const customer = await Customer.findById(customerId);
    if (!customer) return res.status(404).json({ message: 'Customer not found' });
    if (req.user.role !== 'admin' && customer.ownerId.toString() !== req.user._id.toString())
      return res.status(403).json({ message: 'Forbidden' });

    // Filter by status optional
    if (req.query.status) filter.status = req.query.status;

    const leads = await Lead.find(filter).sort({ createdAt: -1 });
    console.log(leads)
    res.json(leads);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
};

export const getLead = async (req, res) => {
  try {
    const lead = await Lead.findById(req.params.leadId);
    if (!lead) return res.status(404).json({ message: 'Lead not found' });

    const customer = await Customer.findById(lead.customerId);
    if (!customer) return res.status(404).json({ message: 'Customer not found' });

    if (req.user.role !== 'admin' && customer.ownerId.toString() !== req.user._id.toString())
      return res.status(403).json({ message: 'Forbidden' });

    res.json(lead);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
};

export const updateLead = async (req, res) => {
  try {
    const lead = await Lead.findById(req.params.leadId);
    if (!lead) return res.status(404).json({ message: 'Lead not found' });

    const customer = await Customer.findById(lead.customerId);
    if (!customer) return res.status(404).json({ message: 'Customer not found' });

    if (req.user.role !== 'admin' && customer.ownerId.toString() !== req.user._id.toString())
      return res.status(403).json({ message: 'Forbidden' });

    const { title, description, status, value } = req.body;
    lead.title = title ?? lead.title;
    lead.description = description ?? lead.description;
    lead.status = status ?? lead.status;
    lead.value = value ?? lead.value;
    await lead.save();
    res.json(lead);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
};

export const deleteLead = async (req, res) => {
  try {
    const lead = await Lead.findById(req.params.leadId);
    if (!lead) return res.status(404).json({ message: 'Lead not found' });

    const customer = await Customer.findById(lead.customerId);
    if (!customer) return res.status(404).json({ message: 'Customer not found' });

    if (req.user.role !== 'admin' && customer.ownerId.toString() !== req.user._id.toString())
      return res.status(403).json({ message: 'Forbidden' });

    await lead.deleteOne();
    res.json({ message: 'Lead deleted' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
};


export const getAllLeads = async (req, res) => {
  try {
    const leads = await Lead.find().sort({ createdAt: -1 });
    console.log(leads)
    res.status(200).json({ success: true, leads });
  } catch (error) {
    console.error("Error in getAllLeads:", error.message);
    return res.status(500).json({ success: false, error: "Server Error while fetching leads" });
  }
};