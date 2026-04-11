import Lead from "../models/Lead.js";

export const createLead = async (req, res) => {
  const lead = await Lead.create(req.body);
  res.json(lead);
};