
const http = require('http');
const getUsers = require('./modules/users');

const server = http.createServer((request, response) => {
    const url = new URL(request.url, 'http://localhost:3003');
    const params = url.searchParams;

    // Обработка параметра hello
    if (params.has('hello')) {
        const name = params.get('hello');

        if (!name || !name.trim()) {
            response.writeHead(400);
            response.end('Enter a name');
            return;
        }

        response.writeHead(200);
        response.end(`Hello, ${name}.`);
        return;
    }

    // Получение пользователей
    if (params.has('users') && params.size === 1) {
        getUsers((err, data) => {
            if (err) {
                response.writeHead(500);
                response.end();
                return;
            }

            response.writeHead(200, {
                'Content-Type': 'application/json',
            });

            response.end(data);
        });

        return;
    }

    // Если параметры отсутствуют
    if (params.size === 0) {
        response.writeHead(200);
        response.end('Hello, World!');
        return;
    }

    // Если переданы неизвестные параметры
    response.writeHead(500);
    response.end();
});

server.listen(3003, '127.0.0.1', () => {
    console.log('Server started at http://127.0.0.1:3003');
});
