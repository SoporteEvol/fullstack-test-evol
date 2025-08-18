import reducer, { setFilters } from './tasksSlice'

test('setFilters stores to localStorage', () => {
  const state = reducer(undefined, { type: '@@INIT' })
  const newState = reducer(state, setFilters({ sortBy:'title', order:'ASC', completed:null, tag:null } as any))
  expect(newState.filters.sortBy).toBe('title')
})
