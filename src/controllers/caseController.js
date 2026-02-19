import Case from "../models/CasesModel.js";

export const createCase = async (req, res) => {
  const newCase = await Case.create(req.body);
  res.status(201).json(newCase);
};

export const getAllCases = async (req, res) => {
  const cases = await Case.find()
    .populate("customer_id")
    .populate("assigned_to", "-password");

  res.json(cases);
};

export const updateCase = async (req, res) => {
  const updated = await Case.findByIdAndUpdate(
    req.params.id,
    req.body,
    { new: true }
  );
  res.json(updated);
};

export const deleteCase = async (req, res) => {
  await Case.findByIdAndDelete(req.params.id);
  res.json({ message: "Case Deleted" });
};