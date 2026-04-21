import express from 'express';
import cors from 'cors';
import path from 'path';
import { initializeDatabase } from './database/init';

// Import routes
import schoolsRouter from './routes/schools';
import classesRouter from './routes/classes';
import studentsRouter from './routes/students';
import attendanceRouter from './routes/attendance';
import gradesRouter from './routes/grades';
import subjectsRouter from './routes/subjects';
import slackRouter from './slack/index';

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());

// Raw body needed for Slack signature verification — must be before express.json()
app.use('/api/slack/events', express.raw({ type: 'application/json' }));

app.use(express.json());

// Servir arquivos estáticos do frontend
const frontendPath = path.join(__dirname, '../../frontend/dist');
app.use(express.static(frontendPath));

// Initialize database
initializeDatabase().then(() => {
  console.log('Database initialized successfully');
}).catch(err => {
  console.error('Failed to initialize database:', err);
  process.exit(1);
});

// Routes
app.use('/api/slack', slackRouter);
app.use('/api/schools', schoolsRouter);
app.use('/api/classes', classesRouter);
app.use('/api/students', studentsRouter);
app.use('/api/attendance', attendanceRouter);
app.use('/api/grades', gradesRouter);
app.use('/api/subjects', subjectsRouter);

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'OK', message: 'School Dashboard API is running' });
});

// SPA fallback - servir index.html para qualquer rota não reconhecida
app.get('*', (req, res) => {
  res.sendFile(path.join(frontendPath, 'index.html'));
});

// Error handling middleware
app.use((err: any, req: express.Request, res: express.Response, next: express.NextFunction) => {
  console.error('Error:', err);
  res.status(500).json({ error: 'Internal server error' });
});

// Start server
app.listen(PORT, () => {
  console.log(`\n🚀 Server running on http://localhost:${PORT}`);
  console.log(`📱 Open your browser and navigate to http://localhost:${PORT}`);
  console.log(`📊 API available at http://localhost:${PORT}/api\n`);
});
