'use strict';

module.exports = {
  async up(queryInterface, Sequelize) {

    // Tabla principal de tareas
    await queryInterface.createTable('tasks', {
      id: { type: Sequelize.INTEGER, primaryKey: true, autoIncrement: true },
      title: { type: Sequelize.STRING, allowNull: false },
      description: { type: Sequelize.TEXT, allowNull: true },
      completed: { type: Sequelize.BOOLEAN, allowNull: false, defaultValue: false },
      dueDate: { type: Sequelize.DATE, allowNull: true },
      createdAt: { type: Sequelize.DATE, allowNull: false, defaultValue: Sequelize.fn('NOW') },
      updatedAt: { type: Sequelize.DATE, allowNull: false, defaultValue: Sequelize.fn('NOW') }
    });

    // Tabla de etiquetas (tags)
    await queryInterface.createTable('tags', {
      id: { type: Sequelize.INTEGER, primaryKey: true, autoIncrement: true },
      name: { type: Sequelize.STRING, allowNull: false, unique: true },
      createdAt: { type: Sequelize.DATE, allowNull: false, defaultValue: Sequelize.fn('NOW') },
      updatedAt: { type: Sequelize.DATE, allowNull: false, defaultValue: Sequelize.fn('NOW') }
    });

    // Tabla pivote para relación N:N (tasks <-> tags)
    await queryInterface.createTable('task_tags', {
      taskId: {
        type: Sequelize.INTEGER,
        references: { model: 'tasks', key: 'id' },
        onDelete: 'CASCADE'
      },
      tagId: {
        type: Sequelize.INTEGER,
        references: { model: 'tags', key: 'id' },
        onDelete: 'CASCADE'
      }
    });

    // Clave primaria compuesta para evitar duplicados en task_tags
    await queryInterface.addConstraint('task_tags', {
      fields: ['taskId', 'tagId'],
      type: 'primary key',
      name: 'pk_task_tags'
    });
  },

  async down(queryInterface) {
    // Rollback en orden inverso para mantener integridad
    await queryInterface.dropTable('task_tags');
    await queryInterface.dropTable('tags');
    await queryInterface.dropTable('tasks');
  }
};
