const handleUpload = (req, res) => {
  if (!req.file) {
    return res.status(400).json({ error: 'No ZIP file uploaded' });
  }

  res.status(200).json({
    message: 'ZIP file uploaded successfully',
    filename: req.file.filename,
    path: req.file.path
  });
};

module.exports = { handleUpload };