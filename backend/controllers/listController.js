import List from "../models/List.js";

export const addFirstItem = async (req, res) => {
  const list = new List(req.body);
  const data = await list.addFirst();
  res.json({ status: true, data });
};

export const addNewItems = async (req, res) => {
  const list = new List(req.body, req.params.id);
  await list.addNew();
  res.json({ status: true });
};

export const getItems = async (req, res) => {
  const data = await List.getListItems();
  res.json({ status: true, data });
};

export const editItems = async (req, res) => {
  const list = new List(req.body, req.params.id, req.params.itemIndex);
  await list.editListItem();
  res.json({ status: true });
};

export const deleteItem = async (req, res) => {
  const list = new List(null, req.params.id, req.params.itemIndex);
  await list.deleteItem();
  res.json({ status: true });
};
