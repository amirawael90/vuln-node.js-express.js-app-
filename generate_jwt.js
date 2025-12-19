const jwt = require('jsonwebtoken');


const payload = {
    id: 1,       // User ID
    role: "admin" // لازم "admin" عشان يعدّي check
};

// المفتاح السري زي الموجود في user.js
require('dotenv').config();
const secret = process.env.JWT_SECRET;


// مدة صلاحية التوكن (اختياري)
const options = {
    expiresIn: '1h'
};

// توليد الـ JWT
const token = jwt.sign(payload, secret, options);

console.log("Bearer " + token);
