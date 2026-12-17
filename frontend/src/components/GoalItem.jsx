import { useDispatch } from 'react-redux'
import { deleteGoal, updateGoal } from '../features/goals/goalSlice'

function GoalItem({ goal }) {
  const dispatch = useDispatch()

  const toggleCompleted = () => {
    dispatch(
      updateGoal({
        id: goal._id,
        completed: !goal.completed,
      })
    )
  }

  return (
    <div className='goal'>
      <div>
        {new Date(goal.createdAt).toLocaleString('en-US')}
      </div>

      <h2
        style={{
          textDecoration: goal.completed ? 'line-through' : 'none',
        }}
      >
        {goal.text}
      </h2>

      <button
        className='btn'
        onClick={toggleCompleted}
      >
        {goal.completed ? 'Undo' : 'Completed'}
      </button>

      <button
        onClick={() => dispatch(deleteGoal(goal._id))}
        className='close'
      >
        X
      </button>
    </div>
  )
}

export default GoalItem