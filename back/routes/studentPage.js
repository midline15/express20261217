const express = require('express');
const router = express.Router();
const path = require('path');

let connection;
router.setConnection = (conn => connection = conn);

router.get('/', async (req, res) => {
  res.sendFile(
    path.join(__dirname, '../../front/student/list.html')
  );
});

router.get('/add', async (req, res) => {
  res.sendFile(
        path.join(__dirname, '../../front/student/add.html')
    );
  });

router.get('/edit/:stuNo', async (req, res) => {
res.sendFile(
      path.join(__dirname, '../../front/student/edit.html')
  );
});
  
  router.get('/:stuNo', async (req, res) => {
    res.sendFile(
          path.join(__dirname, '../../front/student/view.html')
      );
  });


module.exports = router;