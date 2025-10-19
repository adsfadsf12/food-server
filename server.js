// server.js
const express = require('express');
const cors = require('cors');
const app = express();
const port = 3000; // Render가 자동으로 포트를 지정해주므로 이 값은 크게 중요하지 않음

app.use(cors());
app.use(express.json());

// 사용자의 알레르기 정보를 저장할 데이터베이스 역할의 객체
const userDatabase = {};

// 특정 사용자의 알레르기 정보를 저장하는 주소(API)
app.post('/api/user', (req, res) => {
    const { userId, allergies } = req.body;
    if (!userId || !allergies) {
        return res.status(400).json({ message: "userId와 allergies 정보가 필요합니다." });
    }
    userDatabase[userId] = allergies;
    console.log('--- 데이터베이스 업데이트 ---');
    console.log(userDatabase);
    console.log('-------------------------');
    res.status(200).json({ message: `${userId}의 정보가 저장되었습니다.` });
});

// 특정 사용자의 알레르기 정보를 조회하는 주소(API)
app.get('/api/user/:userId', (req, res) => {
    const userId = req.params.userId;
    const allergies = userDatabase[userId];

    if (allergies !== undefined) {
        res.status(200).json({ userId, allergies });
    } else {
        res.status(404).json({ message: "사용자를 찾을 수 없습니다." });
    }
});

app.listen(port, () => {
    console.log(`서버가 http://localhost:${port} 에서 실행 중입니다.`);
});