const express = require('express');
const cors = require('cors');
const path = require('path');
const db = require('./db');

const app = express();
app.use(cors());
app.use(express.json());

// ejs 설정
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, '.')); // .은 경로

let connection;

//  ================================ STUDENT =======================================
app.get('/student', async (req, res) => {
  res.sendFile(
    path.join(__dirname, '../front/student/list.html')
  );
});

app.get('/student/add', async (req, res) => {
  res.sendFile(
        path.join(__dirname, '../front/student/add.html')
    );
  });

app.get('/student/edit/:stuNo', async (req, res) => {
res.sendFile(
      path.join(__dirname, '../front/student/edit.html')
  );
});
  
  app.get('/student/:stuNo', async (req, res) => {
    res.sendFile(
          path.join(__dirname, '../front/student/view.html')
      );
  });

app.get('/api/student', async (req, res) => {
  const { keyword, category } = req.query;
  try {

    let query = `
      SELECT * 
      FROM STUDENT
      `
    let searchQuery = `WHERE STU_NAME LIKE '%' || '${keyword}' || '%' OR STU_NO LIKE '%' || '${keyword}' || '%'`

    if(category != null && category != undefined && category != ""){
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
        result : "success",
        list : rows
    });
  } catch (error) {
    console.error('Error executing query', error);
    res.status(500).send('Error executing query');
  }
});

app.get('/api/student/:stuNo', async (req, res) => {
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
        result : "success",
        info : rows[0]
    });
  } catch (error) {
    console.error('Error executing query', error);
    res.status(500).send('Error executing query');
  }
});

app.delete('/api/student/:stuNo', async (req, res) => {
  const { stuNo } = req.params;

  try {
    await connection.execute(
      `DELETE FROM STUDENT WHERE STU_NO = :stuNo`,
      [stuNo],
      { autoCommit: true }
    );
    res.json({
        result : "success"
    });
  } catch (error) {
    console.error('Error executing delete', error);
    res.status(500).send('Error executing delete');
  }
});

app.post('/api/student', async (req, res) => {
  const { stuNo, stuName, stuDept, stuGrade } = req.body;

  try {
    await connection.execute(
      `INSERT INTO STUDENT (STU_NO, STU_NAME, STU_DEPT, STU_GRADE) VALUES(:stuNo, :stuName, :stuDept, :stuGrade)`,
      [stuNo, stuName, stuDept, stuGrade],
      { autoCommit: true }
    );
    res.json({
        result : "success"
    });
  } catch (error) {
    console.error('Error executing delete', error);
    res.status(500).send('Error executing delete');
  }
});

app.put('/api/student/:stuNo', async (req, res) => {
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
        result : "success"
    });
  } catch (error) {
    console.error('Error executing delete', error);
    res.status(500).send('Error executing delete');
  }
});
// ====================================== STUDENT 끝 ==================================

// ====================================== PROFESSOR 시작 ===================================
app.get('/professor', async (req, res) => {
  const { } = req.query;
  try {
    const result = await connection.execute(`SELECT * FROM PROFESSOR`);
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
        result : "success",
        list : rows
    });
  } catch (error) {
    console.error('Error executing query', error);
    res.status(500).send('Error executing query');
  }
});

app.get('/professor/:profNo', async (req, res) => {
  const { profNo } = req.params;
  try {
    let query = `
      SELECT 
        PROFNO AS "profNo",
        NAME AS "name",
        POSITION AS "position",
        PAY AS "pay",
        P.*
      FROM PROFESSOR P 
      WHERE PROFNO = '${profNo}'`;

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
        result : "success",
        info : rows[0]
    });
  } catch (error) {
    console.error('Error executing query', error);
    res.status(500).send('Error executing query');
  }
});

app.delete('/professor/:profNo', async (req, res) => {
  const { profNo } = req.params;

  try {
    await connection.execute(
      `DELETE FROM PROFESSOR WHERE PROFNO = :profNo`,
      [profNo],
      { autoCommit: true }
    );
    res.json({
        result : "success"
    });
  } catch (error) {
    console.error('Error executing delete', error);
    res.status(500).send('Error executing delete');
  }
});

app.post('/professor', async (req, res) => {
  const { profNo, name, position, pay } = req.body;

  try {
    await connection.execute(
      `INSERT INTO PROFESSOR (PROFNO, NAME, POSITION, PAY) VALUES(:profNo, :name, :position, :pay)`,
      [profNo, name, position, pay],
      { autoCommit: true }
    );
    res.json({
        result : "success"
    });
  } catch (error) {
    console.error('Error executing delete', error);
    res.status(500).send('Error executing delete');
  }
});

app.put('/professor/:profNo', async (req, res) => {
  const { profNo } = req.params;
  const { name, position, pay } = req.body;

  try {
    await connection.execute(
      `UPDATE PROFESSOR SET
        NAME = :name,
        POSITION = :position,
        PAY =  :pay
        WHERE PROFNO = :profNo`,
      
      [name, position, pay, profNo],
      { autoCommit: true }
    );
    res.json({
        result : "success"
    });
  } catch (error) {
    console.error('Error executing delete', error);
    res.status(500).send('Error executing delete');
  }
});

// ====================================== PROFESSOR 끝 ===================================

// 서버 시작
async function startServer(){
    await db.init();
    connection = await db.getConnection();

    app.listen(3000, () => {
      console.log('Server is running on port 3000');
    });
}

startServer();