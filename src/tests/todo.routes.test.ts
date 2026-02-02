import request from 'supertest';
import express from 'express';
import TodoRoutes from '../routes/todo.routes';
import { TodoService } from '../service/todo_service';

const app = express();
app.use(express.json());
app.use('/', new TodoRoutes().router);

beforeEach(() => {
  jest.restoreAllMocks();
});

describe('Todo routes', () => {
  test('POST /todo should create a task and return 201', async () => {
    const mockTask = { _id: '1', title: 'Test' };
    jest.spyOn(TodoService.prototype, 'createTask' as any).mockResolvedValue(mockTask);

    const res = await request(app).post('/todo').send({ title: 'Test' });

    expect(res.status).toBe(201);
    expect(res.body).toEqual(mockTask);
  });

  test('GET /todo should return list of tasks', async () => {
    const mockList = { total: 1, data: [{ _id: '1', title: 'Test' }] };
    jest.spyOn(TodoService.prototype, 'getTasks' as any).mockResolvedValue(mockList);

    const res = await request(app).get('/todo');

    expect(res.status).toBe(200);
    expect(res.body).toEqual(mockList);
  });

  test('GET /todo/:id should return 404 when not found', async () => {
    jest.spyOn(TodoService.prototype, 'getTask' as any).mockResolvedValue(null);

    const res = await request(app).get('/todo/1');

    expect(res.status).toBe(404);
    expect(res.body).toEqual({ error: 'Not found' });
  });

  test('GET /todo/:id should return a task when found', async () => {
    const mockTask = { _id: '1', title: 'Found' };
    jest.spyOn(TodoService.prototype, 'getTask' as any).mockResolvedValue(mockTask);

    const res = await request(app).get('/todo/1');

    expect(res.status).toBe(200);
    expect(res.body).toEqual(mockTask);
  });

  test('PUT /todo/:id should update and return the updated task', async () => {
    const updated = { _id: '1', title: 'Updated' };
    jest.spyOn(TodoService.prototype, 'updateTask' as any).mockResolvedValue(updated);

    const res = await request(app).put('/todo/1').send({ title: 'Updated' });

    expect(res.status).toBe(200);
    expect(res.body).toEqual(updated);
  });

  test('DELETE /todo/:id should delete and return message', async () => {
    jest.spyOn(TodoService.prototype, 'deleteTask' as any).mockResolvedValue({});

    const res = await request(app).delete('/todo/1');

    expect(res.status).toBe(200);
    expect(res.body).toEqual({ message: 'Deleted' });
  });
});
