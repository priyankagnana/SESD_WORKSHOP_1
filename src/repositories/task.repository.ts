import TaskModel from "../schema/todo.schema";

export class TaskRepository {
  create(data: any) {
    return TaskModel.create(data);
  }

  findById(id: string) {
    return TaskModel.findById(id);
  }

  update(id: string, data: any) {
    return TaskModel.findByIdAndUpdate(id, data, { new: true });
  }

  delete(id: string) {
    return TaskModel.findByIdAndDelete(id);
  }

  findAll(filter: any, options: any) {
    return TaskModel.find(filter)
      .sort(options.sort)
      .skip(options.skip)
      .limit(options.limit);
  }

  count(filter: any) {
    return TaskModel.countDocuments(filter);
  }
}
