'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.bulkInsert(
      'tasks',
      [
        {
          title: 'Tarea de ejemplo 1',
          description: 'Descripción de la tarea 1',
          completed: false,
          tags: ['importante', 'personal'],
          dueDate: new Date(),
          createdAt: new Date(),
          updatedAt: new Date(),
        },
        {
          title: 'Tarea de ejemplo 2',
          description: 'Descripción de la tarea 2',
          completed: true,
          tags: ['trabajo'],
          dueDate: new Date(),
          createdAt: new Date(),
          updatedAt: new Date(),
        },
        {
          title: 'Tarea de ejemplo 3',
          description: 'Descripción de la tarea 3',
          completed: false,
          tags: ['personal'],
          dueDate: new Date(),
          createdAt: new Date(),
          updatedAt: new Date(),
        },
      ],
      {},
    );
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.bulkDelete('tasks', null, {});
  },
};
