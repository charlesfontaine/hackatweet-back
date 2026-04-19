var express = require('express');
var router = express.Router();

const User = require('../models/users.js');
const bcrypt = require('bcrypt');
const uid2 = require('uid2');

/* POST user signup account. */
router.post('/signup', function (req, res) {
  if (!req.body.firstname || !req.body.username || !req.body.password) {
    res.json({ result: false, error: 'Missing or empty fields' });
    return;
  } else {
    // Check if the user has not already been registered
    User.findOne({ username: { $regex: new RegExp(req.body.username, 'i') } }).then(data => {
      if (data === null) {
        const hash = bcrypt.hashSync(req.body.password, 10);

        const newUser = new User({
          firstname: req.body.firstname,
          username: req.body.username,
          password: hash,
          token: uid2(32)
        });

        newUser.save().then(newDoc => {
          res.json({ result: true, token: newDoc.token })
        })
      } else {
        // User already exists in database
        res.json({ result: false, error: 'User already exist' })
      }
    });
  }
});

module.exports = router;
