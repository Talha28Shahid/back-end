import {
  createManagerService,
  deleteManagerService,
  getAllManagers,
} from "../services/userService.js";

export const createManager = async (req, res) => {
  try {
    const manager = await createManagerService(req.body);
    res.status(201).json(manager);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};
export const getManager = async (req, res) => {
  try {
    const managers = await getAllManagers();
    res.status(200).json(managers);
  } catch (error) {
    res.status(404).json({ message: error.message });
  }
};

export const deleteManager = async (req, res) => {
  try {
    await deleteManagerService(req.params.id);
    res.status(200).json({ message: "Manager deleted successfully" });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};
