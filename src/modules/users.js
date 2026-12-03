
const fs = require('fs');
const path = require('path');

const usersPath = path.join(__dirname, '../data/users.json');

const getUsers = (callback) => {
    fs.readFile(usersPath, 'utf8', (err, data) => {
        if (err) {
            callback(err);
            return;
        }

        callback(null, data);
    });
};

module.exports = getUsers;
