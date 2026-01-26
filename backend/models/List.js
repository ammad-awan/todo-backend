import { db } from "../db.js";
import { ObjectId } from "mongodb";

const database = await db;
const listCollection = database.collection("list");

const List = function (data, id, index) {
  this.data = data;
  this.id = id;
  this.index = index;
};

List.prototype.addFirst = async function () {
  return await listCollection.insertOne({ listItems: [this.data.item] });
};

List.prototype.addNew = async function () {
  await listCollection.updateOne(
    { _id: new ObjectId(this.id) },
    { $push: { listItems: this.data.item } }
  );
};

List.getListItems = async function () {
  return await listCollection.find().toArray();
};

List.prototype.editListItem = async function () {
  await listCollection.updateOne(
    { _id: new ObjectId(this.id) },
    { $set: { [`listItems.${this.index}`]: this.data.value } }
  );
};

List.prototype.deleteItem = async function () {
  const doc = await listCollection.findOne({ _id: new ObjectId(this.id) });
  doc.listItems.splice(this.index, 1);
  await listCollection.updateOne(
    { _id: new ObjectId(this.id) },
    { $set: { listItems: doc.listItems } }
  );
};

export default List;
