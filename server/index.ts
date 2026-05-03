import express from 'express';
import cors from 'cors';
import fs from 'fs';
import path from 'path';
import { v4 as uuidv4 } from 'uuid';
import multer from 'multer';

const app = express();
const PORT = 3001;

app.use(cors());
app.use(express.json());

// Пути к файлам данных
const DATA_DIR = path.join(__dirname, 'data');
const USERS_FILE = path.join(DATA_DIR, 'users.json');
const PLANTS_FILE = path.join(DATA_DIR, 'plants.json');
const TASKS_FILE = path.join(DATA_DIR, 'tasks.json');
const STATS_FILE = path.join(DATA_DIR, 'stats.json');

// Директория для загрузки изображений
const IMAGES_DIR = path.join(DATA_DIR, 'images');
if (!fs.existsSync(IMAGES_DIR)) {
    fs.mkdirSync(IMAGES_DIR, { recursive: true });
}

// Настройка Multer для загрузки файлов
const storage = multer.diskStorage({
    destination: (req: Express.Request, file: Express.Multer.File, cb: (error: Error | null, destination: string) => void) => {
        cb(null, IMAGES_DIR);
    },
    filename: (req: Express.Request, file: Express.Multer.File, cb: (error: Error | null, filename: string) => void) => {
        cb(null, uuidv4() + path.extname(file.originalname));
    }
});
const upload = multer({ storage: storage });

// Сервируем статические файлы из папки public. Убедитесь, что эта строка остается, если public/uploads используется где-то еще.
// app.use('/public', express.static(path.join(__dirname, 'public')));

// Сервируем статические файлы из папки data/images
app.use('/data/images', express.static(IMAGES_DIR));

// Создаем директорию и файлы, если они не существуют
if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR);
}

const initializeFile = (filePath: string, initialData: any) => {
    if (!fs.existsSync(filePath)) {
        let key = '';
        if (filePath.includes('users')) key = 'users';
        else if (filePath.includes('plants')) key = 'plants';
        else if (filePath.includes('tasks')) key = 'tasks';
        else if (filePath.includes('stats')) key = 'stats';
        fs.writeFileSync(filePath, JSON.stringify({ [key]: initialData }, null, 2));
    }
};

// Инициализация файлов
initializeFile(USERS_FILE, []);
initializeFile(PLANTS_FILE, []);
initializeFile(TASKS_FILE, []);
initializeFile(STATS_FILE, {});

// Вспомогательные функции для работы с JSON файлами
const readJsonFile = (filePath: string) => {
  try {
    const data = fs.readFileSync(filePath, 'utf8');
    const parsed = JSON.parse(data);
    return parsed.users || parsed.plants || parsed.tasks || parsed.stats || {};
  } catch (error) {
    console.error('Ошибка при чтении файла:', error);
    return {};
  }
};

const writeJsonFile = (filePath: string, data: any) => {
  try {
    let key = '';
    if (filePath.includes('users')) key = 'users';
    else if (filePath.includes('plants')) key = 'plants';
    else if (filePath.includes('tasks')) key = 'tasks';
    else if (filePath.includes('stats')) key = 'stats';
    fs.writeFileSync(filePath, JSON.stringify({ [key]: data }, null, 2));
    return true;
  } catch (error) {
    console.error('Ошибка при записи в файл:', error);
    return false;
  }
};

// Middleware для проверки токена
const authMiddleware = (req: express.Request, res: express.Response, next: express.NextFunction) => {
    const authHeader = req.headers.authorization;
    if (!authHeader) {
        return res.status(401).json({ message: 'Требуется авторизация' });
    }

    const token = authHeader.split(' ')[1];
    if (token !== 'mock-jwt-token') {
        return res.status(401).json({ message: 'Недействительный токен' });
    }

    next();
};

// Аутентификация
app.post('/api/auth/login', (req, res) => {
  const { email, password } = req.body;
  const users = readJsonFile(USERS_FILE);
  const user = users.find((u: any) => u.email === email && u.password === password);

  if (user) {
    res.json({
      user: {
        id: user.id,
        email: user.email,
        firstName: user.firstName,
        lastName: user.lastName,
        phone: user.phone,
        location: user.location,
        stats: user.stats
      },
      token: 'mock-jwt-token'
    });
  } else {
    res.status(401).json({ message: 'Неверный email или пароль' });
  }
});

// Регистрация
app.post('/api/auth/register', (req, res) => {
    const { email, password, firstName, lastName } = req.body;
    const users = readJsonFile(USERS_FILE);

    // Проверяем, не существует ли уже пользователь с таким email
    if (users.some((u: any) => u.email === email)) {
        return res.status(400).json({ message: 'Пользователь с таким email уже существует' });
    }

    const newUser = {
        id: uuidv4(),
        email,
        password, // В реальном приложении пароль должен быть хеширован
        firstName,
        lastName,
        stats: {
            totalPlants: 0,
            healthyPlants: 0,
            needsAttention: 0,
            completedTasks: 0
        }
    };

    users.push(newUser);
    writeJsonFile(USERS_FILE, users);

    res.status(201).json({
        user: {
            id: newUser.id,
            email: newUser.email,
            firstName: newUser.firstName,
            lastName: newUser.lastName,
            stats: newUser.stats
        },
        token: 'mock-jwt-token'
    });
});

// Получение данных текущего пользователя
app.get('/api/user/me', authMiddleware, (req, res) => {
  const users = readJsonFile(USERS_FILE);
    // В реальном приложении здесь должна быть проверка токена и получение userId из него
    // Для тестирования берем первого пользователя
    const user = users[0];

  if (user) {
    res.json({
      id: user.id,
      email: user.email,
      firstName: user.firstName,
      lastName: user.lastName,
      phone: user.phone,
      location: user.location,
      stats: user.stats
    });
  } else {
    res.status(404).json({ message: 'Пользователь не найден' });
  }
});

// Обновление данных пользователя
app.put('/api/user/me', authMiddleware, (req, res) => {
  const users = readJsonFile(USERS_FILE);
  // Для тестирования обновляем первого пользователя
  const userIndex = 0; 

  if (users[userIndex]) {
    const updatedUser = {
      ...users[userIndex],
      ...req.body,
    };
    users[userIndex] = updatedUser;
    writeJsonFile(USERS_FILE, users);
    res.json(updatedUser);
  } else {
    res.status(404).json({ message: 'Пользователь не найден' });
  }
});

// Растения
app.get('/api/plants', authMiddleware, (req, res) => {
  const plants = readJsonFile(PLANTS_FILE);
  res.json(plants);
});

app.post('/api/plants', authMiddleware, upload.single('image'), (req, res) => {
  console.log('Received POST /api/plants request');
  console.log('req.body:', req.body);
  console.log('req.file:', req.file);

  const plants = readJsonFile(PLANTS_FILE);
  const newPlant = {
    id: uuidv4(),
    ...req.body,
        lastWatered: new Date(req.body.lastWatered),
        nextWatering: new Date(req.body.nextWatering),
        createdAt: new Date(),
        image: req.file ? `/data/images/${req.file.filename}` : undefined // Обновляем путь к изображению
  };
  plants.push(newPlant);
  writeJsonFile(PLANTS_FILE, plants);
  res.status(201).json(newPlant);
});

app.put('/api/plants/:id', authMiddleware, upload.single('image'), (req, res) => {
  const plants = readJsonFile(PLANTS_FILE);
  const index = plants.findIndex((p: any) => p.id === req.params.id);
  if (index !== -1) {
        const updatedPlant = {
            ...plants[index],
            ...req.body,
            lastWatered: new Date(req.body.lastWatered),
            nextWatering: new Date(req.body.nextWatering),
            image: req.file ? `/data/images/${req.file.filename}` : plants[index].image // Обновляем путь, если новое изображение загружено
        };
        plants[index] = updatedPlant;
    writeJsonFile(PLANTS_FILE, plants);
        res.json(updatedPlant);
  } else {
    res.status(404).json({ message: 'Растение не найдено' });
  }
});

app.delete('/api/plants/:id', authMiddleware, (req, res) => {
  const plants = readJsonFile(PLANTS_FILE);
  const filteredPlants = plants.filter((p: any) => p.id !== req.params.id);
  writeJsonFile(PLANTS_FILE, filteredPlants);
  res.status(204).send();
});

// Задачи
app.get('/api/tasks', authMiddleware, (req, res) => {
  const tasks = readJsonFile(TASKS_FILE);
  res.json(tasks);
});

app.post('/api/tasks', authMiddleware, (req, res) => {
  const tasks = readJsonFile(TASKS_FILE);
  const newTask = {
    id: uuidv4(),
    ...req.body,
    isCompleted: false, // Новая задача по умолчанию не выполнена
    createdAt: new Date().toISOString()
  };
  tasks.push(newTask);
  writeJsonFile(TASKS_FILE, tasks);
  res.status(201).json(newTask);
});

app.put('/api/tasks/:id', authMiddleware, (req, res) => {
  const tasks = readJsonFile(TASKS_FILE);
  const index = tasks.findIndex((t: any) => t.id === req.params.id);
  if (index !== -1) {
    const updatedTask = {
      ...tasks[index],
      ...req.body,
      // Явно обрабатываем isCompleted, так как это важный флаг
      isCompleted: req.body.isCompleted !== undefined ? req.body.isCompleted : tasks[index].isCompleted,
    };
    tasks[index] = updatedTask;
    writeJsonFile(TASKS_FILE, tasks);
    res.json(updatedTask);
  } else {
    res.status(404).json({ message: 'Задача не найдена' });
  }
});

app.delete('/api/tasks/:id', authMiddleware, (req, res) => {
  const tasks = readJsonFile(TASKS_FILE);
  const filteredTasks = tasks.filter((t: any) => t.id !== req.params.id);
  writeJsonFile(TASKS_FILE, filteredTasks);
  res.status(204).send();
});

// Статистика
app.get('/api/stats', authMiddleware, (req, res) => {
    try {
        const plants = readJsonFile(PLANTS_FILE);
        const rawStats = readJsonFile(STATS_FILE);

        // Вычисляем статистику по растениям на лету
        const healthStats = {
            healthy: Array.isArray(plants) ? plants.filter((p: any) => p.status === 'healthy').length : 0,
            needsAttention: Array.isArray(plants) ? plants.filter((p: any) => p.status === 'needs_attention').length : 0,
            problems: Array.isArray(plants) ? plants.filter((p: any) => p.status === 'problems').length : 0,
        };

        const typeDistribution = {
            indoor: Array.isArray(plants) ? plants.filter((p: any) => p.type === 'indoor' || p.type === 'INDOOR').length : 0,
            outdoor: Array.isArray(plants) ? plants.filter((p: any) => p.type === 'outdoor' || p.type === 'OUTDOOR').length : 0,
            succulent: Array.isArray(plants) ? plants.filter((p: any) => p.type === 'succulent' || p.type === 'SUCCULENT').length : 0,
        };

        const response = {
            healthStats,
            typeDistribution,
            activityStats: rawStats?.activityStats ?? { daily: [], weekly: [], monthly: [], yearly: [] }
        };

        res.json(response);
    } catch (e) {
        console.error('Ошибка вычисления статистики:', e);
        res.status(500).json({ message: 'Не удалось получить статистику' });
    }
});

// Обработка ошибок
app.use((err: any, req: express.Request, res: express.Response, next: express.NextFunction) => {
  console.error('Ошибка сервера:', err);
  res.status(500).json({ message: 'Внутренняя ошибка сервера' });
});

app.listen(PORT, () => {
  console.log(`Сервер запущен на порту ${PORT}`);
}); 