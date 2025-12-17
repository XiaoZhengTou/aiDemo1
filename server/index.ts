import express from 'express';
import chatRoutes from './routes/chat';
import ragQARoutes from './routes/ragQA';
import codeAssistantRoutes from './routes/codeAssistant';

const app = express();
const port = 3000;

// Middleware
app.use(express.json());

// Routes (API)
app.use('/api/chat', chatRoutes);
app.use('/api/rag-qa', ragQARoutes);
app.use('/api/code-assistant', codeAssistantRoutes);

// Start server
app.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`);
});