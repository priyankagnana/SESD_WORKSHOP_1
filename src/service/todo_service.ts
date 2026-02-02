import { TaskRepository } from "../repositories/task.repository";

export class TodoService {
  private repo = new TaskRepository();

  async createTask(data: any) {
    if (!data.title || data.title.length < 3) {
      throw new Error("Title too short");
    }

    return this.repo.create(data);
  }

  async getTasks(query: any) {
    const {
      search,
      category,
      status,
      page = 1,
      limit = 5,
      sort = "-createdAt",
    } = query;

    const filter: any = {};

    if (search) filter.title = { $regex: search, $options: "i" };

    if (category) filter.category = category;

    if (status !== undefined) filter.status = status === "true";

    const skip = (page - 1) * limit;

    const data = await this.repo.findAll(filter, {
      sort,
      skip,
      limit: Number(limit),
    });

    const total = await this.repo.count(filter);

    return { total, data };
  }

  getTask(id: string) {
    return this.repo.findById(id);
  }

  updateTask(id: string, data: any) {
    return this.repo.update(id, data);
  }

  deleteTask(id: string) {
    return this.repo.delete(id);
  }
}
