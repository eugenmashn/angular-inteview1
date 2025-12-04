import { Component, computed, signal } from '@angular/core';

interface Todo {
  id: number;
  title: string;
  completed: boolean;
}

type FilterType = 'all' | 'active' | 'completed';


@Component({
  selector: 'app-root',
  imports: [],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class AppComponent {
  title = 'interview-test';

  todos = signal<Todo[]>([
    {
      id: 1,
      title: 'Learn Angular Signals',
      completed: true
    },
    {
      id: 2,
      title: 'Build a Todo App',
      completed: true
    },
    {
      id: 3,
      title: 'Master Computed Signals',
      completed: false
    },
    {
      id: 4,
      title: 'Prepare for Angular Interview',
      completed: false
    },
    {
      id: 5,
      title: 'Practice Signal Effects',
      completed: false
    },
    {
      id: 6,
      title: 'Learn RxJS Interop',
      completed: true
    },
    {
      id: 7,
      title: 'Understand Change Detection',
      completed: false
    },
    {
      id: 8,
      title: 'Study Standalone Components',
      completed: true
    }
  ]);
  filter = signal<FilterType>('all');
  newTodoTitle = signal('');

   filteredTodos = computed(() => {
    const filter = this.filter();
    const todos = this.todos();
    
    switch (filter) {
      case 'active':
        return todos.filter(todo => !todo.completed);
      case 'completed':
        return todos.filter(todo => todo.completed);
      default:
        return todos;
    }
  });
  
  activeTodosCount = computed(() => 
    this.todos().filter(todo => !todo.completed).length
  );
  
  completedTodosCount = computed(() => 
    this.todos().filter(todo => todo.completed).length
  );
  
  // Methods
  addTodo() {
    const title = this.newTodoTitle().trim();
    if (title) {
      const newTodo: Todo = {
        id: Date.now(),
        title,
        completed: false
      };
      this.todos.update(todos => [...todos, newTodo]);
      this.newTodoTitle.set('');
    }
  }
  
  toggleTodo(id: number) {
    this.todos.update(todos =>
      todos.map(todo =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    );
  }
  
  deleteTodo(id: number) {
    this.todos.update(todos => todos.filter(todo => todo.id !== id));
  }
  
  setFilter(filter: FilterType) {
    this.filter.set(filter);
  }
  
  clearCompleted() {
    this.todos.update(todos => todos.filter(todo => !todo.completed));
  }

}
