
const insert = (req, res) => {
  const {firstname, lastname} = req.body;

  res.status(200).json({
    message: "user inserted"
  })
};

module.exports = {insert}