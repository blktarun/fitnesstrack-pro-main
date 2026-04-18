import { useEffect, useState } from 'react'

const STORAGE_KEY = 'fittracker-pro-v1'

const defaultState = {
  profile: { name: '', heightCm: 0, weightKg: 0 },
  goals: { calories: 2200, protein: 150, carbs: 250, fat: 70, waterMl: 2500, sleepHours: 8 },
  today: { workouts: [], meals: [], waterMl: 0, sleepHours: 0 },
  history: [],
}

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    return raw ? { ...defaultState, ...JSON.parse(raw) } : defaultState
  } catch {
    return defaultState
  }
}

export default function App() {
  const [state, setState] = useState(loadState)

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state))
  }, [state])

  const bmi =
    state.profile.heightCm > 0 && state.profile.weightKg > 0
      ? (state.profile.weightKg / Math.pow(state.profile.heightCm / 100, 2)).toFixed(1)
      : '—'

  const workoutPct = state.today.workouts.length
    ? Math.round(
        (state.today.workouts.filter((w) => w.done).length / state.today.workouts.length) * 100,
      )
    : 0

  const totals = state.today.meals.reduce(
    (acc, m) => ({
      calories: acc.calories + (m.calories || 0),
      protein: acc.protein + (m.protein || 0),
      carbs: acc.carbs + (m.carbs || 0),
      fat: acc.fat + (m.fat || 0),
    }),
    { calories: 0, protein: 0, carbs: 0, fat: 0 },
  )

  const addWorkout = () => {
    const name = prompt('Workout name?')
    if (!name) return
    setState((s) => ({
      ...s,
      today: { ...s.today, workouts: [...s.today.workouts, { id: Date.now(), name, done: false }] },
    }))
  }

  const toggleWorkout = (id) =>
    setState((s) => ({
      ...s,
      today: {
        ...s.today,
        workouts: s.today.workouts.map((w) => (w.id === id ? { ...w, done: !w.done } : w)),
      },
    }))

  const addMeal = () => {
    const name = prompt('Meal name?')
    if (!name) return
    const calories = Number(prompt('Calories?') || 0)
    const protein = Number(prompt('Protein (g)?') || 0)
    const carbs = Number(prompt('Carbs (g)?') || 0)
    const fat = Number(prompt('Fat (g)?') || 0)
    setState((s) => ({
      ...s,
      today: {
        ...s.today,
        meals: [...s.today.meals, { id: Date.now(), name, calories, protein, carbs, fat }],
      },
    }))
  }

  const addWater = (ml) =>
    setState((s) => ({ ...s, today: { ...s.today, waterMl: s.today.waterMl + ml } }))

  const setSleep = (hours) =>
    setState((s) => ({ ...s, today: { ...s.today, sleepHours: Number(hours) } }))

  const updateProfile = (patch) =>
    setState((s) => ({ ...s, profile: { ...s.profile, ...patch } }))

  const resetAll = () => {
    if (confirm('Reset all data?')) setState(defaultState)
  }

  return (
    <div className="app">
      <header className="header">
        <h1>FitTracker Pro</h1>
        <p className="tagline">Your personal fitness dashboard</p>
      </header>

      <main className="grid">
        <section className="card">
          <h2>Profile</h2>
          <label>
            Name
            <input
              value={state.profile.name}
              onChange={(e) => updateProfile({ name: e.target.value })}
              placeholder="Your name"
            />
          </label>
          <label>
            Height (cm)
            <input
              type="number"
              value={state.profile.heightCm || ''}
              onChange={(e) => updateProfile({ heightCm: Number(e.target.value) })}
            />
          </label>
          <label>
            Weight (kg)
            <input
              type="number"
              value={state.profile.weightKg || ''}
              onChange={(e) => updateProfile({ weightKg: Number(e.target.value) })}
            />
          </label>
          <p className="stat">BMI: <strong>{bmi}</strong></p>
        </section>

        <section className="card">
          <h2>Workouts <span className="badge">{workoutPct}%</span></h2>
          <ul className="list">
            {state.today.workouts.length === 0 && <li className="muted">No workouts yet.</li>}
            {state.today.workouts.map((w) => (
              <li key={w.id}>
                <label>
                  <input type="checkbox" checked={w.done} onChange={() => toggleWorkout(w.id)} />
                  <span className={w.done ? 'done' : ''}>{w.name}</span>
                </label>
              </li>
            ))}
          </ul>
          <button onClick={addWorkout}>+ Add workout</button>
        </section>

        <section className="card">
          <h2>Nutrition</h2>
          <div className="macros">
            <div><span>{totals.calories}</span><small>/ {state.goals.calories} kcal</small></div>
            <div><span>{totals.protein}g</span><small>/ {state.goals.protein}g P</small></div>
            <div><span>{totals.carbs}g</span><small>/ {state.goals.carbs}g C</small></div>
            <div><span>{totals.fat}g</span><small>/ {state.goals.fat}g F</small></div>
          </div>
          <ul className="list">
            {state.today.meals.length === 0 && <li className="muted">No meals logged.</li>}
            {state.today.meals.map((m) => (
              <li key={m.id}>{m.name} — {m.calories} kcal</li>
            ))}
          </ul>
          <button onClick={addMeal}>+ Log meal</button>
        </section>

        <section className="card">
          <h2>Water & Sleep</h2>
          <p className="stat">
            Water: <strong>{state.today.waterMl} ml</strong> / {state.goals.waterMl} ml
          </p>
          <div className="row">
            <button onClick={() => addWater(250)}>+250ml</button>
            <button onClick={() => addWater(500)}>+500ml</button>
          </div>
          <label>
            Sleep last night (hours)
            <input
              type="number"
              step="0.5"
              value={state.today.sleepHours || ''}
              onChange={(e) => setSleep(e.target.value)}
            />
          </label>
        </section>
      </main>

      <footer className="footer">
        <button className="danger" onClick={resetAll}>Reset all data</button>
        <p className="muted small">Data is saved locally in your browser.</p>
      </footer>
    </div>
  )
}
