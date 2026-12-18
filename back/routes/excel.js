const express = require('express');
const router = express.Router();
const ExcelJS = require('exceljs');

let connection;
router.setConnection = (conn => connection = conn);

router.get('/', async (req, res) => {
  const workbook = new ExcelJS.Workbook();
  const sheet = workbook.addWorksheet("회원관리");
  // sheet.getCell("A1").value = "아이디";
  // sheet.getCell("B1").value = "이름";
  // sheet.getCell("C1").value = "나이";

  // sheet.getCell("A2").value = "test1234";
  // sheet.getCell("B2").value = "홍길동";
  // sheet.getCell("C2").value = 1234;

  sheet.mergeCells("A1:C1");
  sheet.getCell("A1").value = "학생 정보";
  sheet.getCell("A1").alignment = {
    horizontal : "center",
    vertical : "middle"
  }

  sheet.addRow(["아이디", "이름", "나이"]);
  sheet.addRow(["test1234", "홍", 1]);
  sheet.addRow(["tes234", "김", 11]);

  let users = [
    ["park", "박", 2],
    ["lee", "이", 3]
  ]

  sheet.addRows(users);

  let cell_a1 = sheet.getCell("A1");
  cell_a1.font = {
    bold : true,
    size : 20,
    color: {argb : "EEEEEEEE"}
  };
  cell_a1.fill = {
    type: "pattern",
    pattern: "darkTrellis",
    fgColor: {argb : "22222222"}
  }

  await workbook.xlsx.writeFile("test.xlsx");
  res.send("Hello")
});

router.get('/student', async (req, res) => {
  try {

    let query = `
      SELECT * 
      FROM STUDENT
      `
    const result = await connection.execute(query);
    const columnNames = result.metaData.map(column => column.name);

    const workbook = new ExcelJS.Workbook();
    const sheet = workbook.addWorksheet("학생관리");
    sheet.addRow(columnNames);
    sheet.addRows(result.rows);

    await workbook.xlsx.writeFile("student.xlsx");

    res.json({
      result: "success"
    });
  } catch (error) {
    console.error('Error executing query', error);
    res.status(500).send('Error executing query');
  }
});

module.exports = router;