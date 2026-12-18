const express = require('express');
const cors = require('cors');
const path = require('path');
const db = require('./db');
const QRCode = require('qrcode');
const cron = require('node-cron');

const studentPageRouter = require('./routes/studentPage');
const studentApiRouter = require('./routes/studentApi');
const professorRouter = require('./routes/professor');
const userRouter = require('./routes/user');
const excelRouter = require('./routes/excel');


const app = express();
app.use(cors());
app.use(express.json());

// ejs 설정
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, '.')); // .은 경로

let connection;

//
app.get('/', async (req, res) => {
  let qrcode = await QRCode.toDataURL('https://www.naver.com')
  res.send(`<img src=${qrcode}>`);
});

cron.schedule("0 9 * * 1-5",()=>{
  console.log("반보오오오옥");
  console.log(new Date().toLocaleTimeString())
});

// 서버 시작
async function startServer(){
    await db.init();
    connection = await db.getConnection();
    studentApiRouter.setConnection(connection);
    professorRouter.setConnection(connection);
    userRouter.setConnection(connection);
    excelRouter.setConnection(connection);

     // 페이지 라우터
    app.use('/student', studentPageRouter);

    // API 라우터
    app.use('/api/student', studentApiRouter);

    app.use("/professor", professorRouter);
    
    app.use("/user", userRouter);
    
    app.use("/excel", excelRouter);

    app.listen(3000, () => {
      console.log('Server is running on port 3000');
    });
}

startServer();