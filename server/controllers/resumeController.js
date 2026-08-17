import Resume from "../models/Resume.js";

export async function listResumes(req, res, next) {
  try {
    const list = await Resume.find({ userId: req.user.id }).sort({ updatedAt: -1 });
    res.json(list);
  } catch (err) {
    next(err);
  }
}

export async function createResume(req, res, next) {
  try {
    const r = await Resume.create({
      userId: req.user.id,
      title: req.body.title || "My Resume",
      data: req.body.data || {}
    });
    res.status(201).json(r);
  } catch (err) {
    next(err);
  }
}

export async function getResume(req, res, next) {
  try {
    const r = await Resume.findOne({ _id: req.params.id, userId: req.user.id });
    if (!r) return res.status(404).json({ message: "Resume not found" });
    res.json(r);
  } catch (err) {
    next(err);
  }
}

export async function updateResume(req, res, next) {
  try {
    const r = await Resume.findOneAndUpdate(
      { _id: req.params.id, userId: req.user.id },
      { title: req.body.title, data: req.body.data },
      { new: true }
    );
    if (!r) return res.status(404).json({ message: "Resume not found" });
    res.json(r);
  } catch (err) {
    next(err);
  }
}

export async function deleteResume(req, res, next) {
  try {
    await Resume.deleteOne({ _id: req.params.id, userId: req.user.id });
    res.json({ message: "Deleted" });
  } catch (err) {
    next(err);
  }
}
