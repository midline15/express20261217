const express = require('express');
const router = express.Router();
var ExcelJS = require('exceljs');

let connection;
router.setConnection = (conn => connection = conn);

router.get('/', async (req, res) => {
  const { keyword, category } = req.query;
  try {

    let query = `
      SELECT * 
      FROM STUDENT
      `
    let searchQuery = `WHERE STU_NAME LIKE '%' || '${keyword}' || '%' OR STU_NO LIKE '%' || '${keyword}' || '%'`

    if (category != null && category != undefined && category != "") {
      searchQuery = ` WHERE ${category} LIKE '%' || '${keyword}' || '%'`
    }
    const result = await connection.execute(query + searchQuery);
    const columnNames = result.metaData.map(column => column.name);
    // 쿼리 결과를 JSON 형태로 변환
    const rows = result.rows.map(row => {
      // 각 행의 데이터를 컬럼명에 맞게 매핑하여 JSON 객체로 변환
      const obj = {};
      columnNames.forEach((columnName, index) => {
        obj[columnName] = row[index];
      });
      return obj;
    });
    res.json({
      result: "success",
      list: rows
    });
  } catch (error) {
    console.error('Error executing query', error);
    res.status(500).send('Error executing query');
  }
});

router.get('/:stuNo', async (req, res) => {
  const { stuNo } = req.params;
  try {
    let query = `
      SELECT 
        STU_NO AS "stuNo",
        STU_NAME AS "stuName",
        STU_DEPT AS "stuDept",
        STU_GRADE AS "stuGrade",
        S.*
      FROM STUDENT S 
      WHERE STU_NO = '${stuNo}'`;

    const result = await connection.execute(query);
    const columnNames = result.metaData.map(column => column.name);

    // 쿼리 결과를 JSON 형태로 변환
    const rows = result.rows.map(row => {
      // 각 행의 데이터를 컬럼명에 맞게 매핑하여 JSON 객체로 변환
      const obj = {};
      columnNames.forEach((columnName, index) => {
        obj[columnName] = row[index];
      });
      return obj;
    });
    res.json({
      result: "success",
      info: rows[0]
    });
  } catch (error) {
    console.error('Error executing query', error);
    res.status(500).send('Error executing query');
  }
});

router.delete('/:stuNo', async (req, res) => {
  const { stuNo } = req.params;

  try {

    const stuNoList = stuNo.split(',').map(no => no.trim().padEnd(8, ' '));

    const binds = {};

    const params = stuNoList.map((no, index) => {
      binds[`stuNo${index}`] = no;
      return `:stuNo${index}`;
    });

    const result = await connection.execute(
      `DELETE FROM STUDENT WHERE STU_NO IN (${params.join(', ')})`,
      binds,
      { autoCommit: true }
    );

    console.log('SQL:', params);
    console.log('Binds:', binds);
    console.log('삭제 행 수:', result.rowsAffected);

    res.json({
      result: "success"
    });
  } catch (error) {
    console.error('Error executing delete', error);
    res.status(500).send('Error executing delete');
  }
});

router.post('/', async (req, res) => {
  const { stuNo, stuName, stuDept, stuGrade } = req.body;

  try {
    await connection.execute(
      `INSERT INTO STUDENT (STU_NO, STU_NAME, STU_DEPT, STU_GRADE) VALUES(:stuNo, :stuName, :stuDept, :stuGrade)`,
      [stuNo, stuName, stuDept, stuGrade],
      { autoCommit: true }
    );
    res.json({
      result: "success"
    });
  } catch (error) {
    console.error('Error executing delete', error);
    res.status(500).send('Error executing delete');
  }
});

router.put('/:stuNo', async (req, res) => {
  const { stuNo } = req.params;
  const { stuName, stuDept, stuGrade } = req.body;

  try {
    await connection.execute(
      `UPDATE STUDENT SET
        STU_NAME = :stuName,
        STU_DEPT = :stuDept,
        STU_GRADE =  :stuGrade
        WHERE STU_NO = :stuNo`,

      [stuName, stuDept, stuGrade, stuNo],
      { autoCommit: true }
    );
    res.json({
      result: "success"
    });
  } catch (error) {
    console.error('Error executing delete', error);
    res.status(500).send('Error executing delete');
  }
});

module.exports = router;