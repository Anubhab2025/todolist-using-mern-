import React from 'react';
import { ListTodo } from 'lucide-react';
import { TodoForm } from './components/TodoForm';
import { TodoFilters } from './components/TodoFilters';
import { TodoItem } from './components/TodoItem';
import { TodoStats } from './components/TodoStats';
import { useTodos } from './hooks/useTodos';

function App() {
  const {
    todos,
    filter,
    searchQuery,
    setFilter,
    setSearchQuery,
    addTodo,
    toggleTodo,
    updateTodo,
    deleteTodo,
    totalTodos,
    activeTodos,
    completedTodos,
  } = useTodos();

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-400 via-purple-500 to-pink-500">
      <div className="container mx-auto px-4 py-8 max-w-4xl">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="bg-white/20 backdrop-blur-sm rounded-2xl p-3">
              <ListTodo className="w-8 h-8 text-white" />
            </div>
            <h1 className="text-4xl font-bold text-white">TaskFlow</h1>
          </div>
          <p className="text-white/80 text-lg">
            Organize your life, one task at a time
          </p>
        </div>

        {/* Stats */}
        <TodoStats
          total={totalTodos}
          active={activeTodos}
          completed={completedTodos}
        />

        {/* Add Todo Form */}
        <TodoForm onAddTodo={addTodo} />

        {/* Filters */}
        <TodoFilters
          filter={filter}
          searchQuery={searchQuery}
          onFilterChange={setFilter}
          onSearchChange={setSearchQuery}
          stats={{
            total: totalTodos,
            active: activeTodos,
            completed: completedTodos,
          }}
        />

        {/* Todo List */}
        <div className="space-y-3">
          {todos.length === 0 ? (
            <div className="text-center py-12">
              <div className="bg-white/20 backdrop-blur-sm rounded-2xl p-8 inline-block">
                <ListTodo className="w-16 h-16 text-white/60 mx-auto mb-4" />
                <h3 className="text-xl font-semibold text-white mb-2">
                  {filter === 'completed' 
                    ? 'No completed tasks yet'
                    : filter === 'active'
                    ? 'No active tasks'
                    : searchQuery
                    ? 'No tasks found'
                    : 'No tasks yet'
                  }
                </h3>
                <p className="text-white/70">
                  {filter === 'completed' 
                    ? 'Complete some tasks to see them here'
                    : filter === 'active'
                    ? 'All tasks are completed! 🎉'
                    : searchQuery
                    ? 'Try a different search term'
                    : 'Add your first task to get started'
                  }
                </p>
              </div>
            </div>
          ) : (
            <div className="space-y-3">
              {todos.map((todo) => (
                <TodoItem
                  key={todo.id}
                  todo={todo}
                  onToggle={toggleTodo}
                  onUpdate={updateTodo}
                  onDelete={deleteTodo}
                />
              ))}
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="mt-12 text-center">
          <p className="text-white/60 text-sm">
            Built with React and Tailwind CSS
          </p>
        </div>
      </div>
    </div>
  );
}

export default App;