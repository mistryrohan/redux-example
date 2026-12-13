Redux is one JS object that holds the app's state and is kept outside the components 
Components read and write to it, that is all

Redux Toolkit (RTK / RTK queries) is the modern way to write Redux, the old versions has boilerplate 

The core pieces are:
Store - the container that holds all the state
State - the data in the store, ex. { counter: { value: 5 } }
Action - A message describing what happnened
Reducer - a function that is only allowed to change state, it is immutable so it replaces the state not mutate the original value 
(oldState, action) => newState

Dispatch - how you send an action to the store
Selector - a function that reads one piece of state, ex. state => state.counter.value

Slice - RTK's bundle of state + reducers + action for one feature

---

Flow:

You click a component -> component calls dispatch(action) -> 
the store runs the reducer with the current state and action ->
the reducer returns the new state ->
the store saves the new state -> useSelector sees the new value and rerenders component

---