import { ref, onMounted } from 'vue'
import { supabase, type Todo } from '@/lib/supabase'

export function useTodos() {
  const todos = ref<Todo[]>([])
  const loading = ref(false)
  const newTodo = ref('')

  const fetchTodos = async () => {
    console.log('Fetching todos...')
    loading.value = true
    const { data, error } = await supabase
      .from('todos')
      .select('*')
      .order('inserted_at', { ascending: false })
    console.log('Fetch result:', { data, error })
    console.log('First todo:', data?.[0])
    if (!error && data) todos.value = data
    loading.value = false
  }

  const addTodo = async () => {
    if (!newTodo.value.trim()) return
    console.log('Adding todo:', newTodo.value)
    
    const { data, error } = await supabase
      .from('todos')
      .insert({ title: newTodo.value, completed: false })
      .select()
    
    console.log('Insert result:', { data, error })
    
    if (!error) {
      newTodo.value = ''
      await fetchTodos()
    }
  }

  const toggleTodo = async (todo: Todo) => {
    console.log('Toggling todo:', todo)
    const { error } = await supabase
      .from('todos')
      .update({ completed: !todo.completed })
      .eq('id', todo.id)
    console.log('Toggle error:', error)
    await fetchTodos()
  }

  const deleteTodo = async (todo: Todo) => {
    console.log('Deleting todo:', todo)
    const { data, error } = await supabase
      .from('todos')
      .delete()
      .eq('id', todo.id)
      .select()
    console.log('Delete result:', { data, error })
    await fetchTodos()
  }

  onMounted(fetchTodos)

  return { todos, newTodo, loading, addTodo, toggleTodo, deleteTodo }
}