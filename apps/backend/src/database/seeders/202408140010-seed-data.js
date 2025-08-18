'use strict';

module.exports = {
  async up (queryInterface) {
    // inserto tareas iniciales con fechas de prueba
    const [task1, task2] = await queryInterface.bulkInsert('tasks', [
      { title: 'Configurar proyecto', description: 'Inicializar monorepo y docker', completed: false, dueDate: new Date(Date.now() + 86400000) },
      { title: 'Implementar CRUD', description: 'Endpoints NestJS y UI React', completed: false, dueDate: new Date(Date.now() + 172800000) }
    ], { returning: true });

    // creo algunos tags basicos
    const [t1, t2, t3] = await queryInterface.bulkInsert('tags', [
      { name: 'backend' }, { name: 'frontend' }, { name: 'infra' }
    ], { returning: true });

    // relaciono las tareas con los tags
    await queryInterface.bulkInsert('task_tags', [
      { taskId: task1.id, tagId: t3.id },
      { taskId: task2.id, tagId: t1.id },
      { taskId: task2.id, tagId: t2.id }
    ]);
  },

  async down (queryInterface) {
    // limpio todo en orden
    await queryInterface.bulkDelete('task_tags', null, {});
    await queryInterface.bulkDelete('tags', null, {});
    await queryInterface.bulkDelete('tasks', null, {});
  }
};
