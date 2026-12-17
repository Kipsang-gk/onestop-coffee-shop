import { createContext, useCallback, useContext, useEffect, useMemo, useReducer } from 'react';
import { coffeeApi } from '../services/coffeeApi';

const CoffeeContext = createContext(null);

const initialState = {
  coffees: [],
  status: 'loading',
  error: ''
};

function reducer(state, action) {
  switch (action.type) {
    case 'LOAD_SUCCESS':
      return { coffees: action.payload, status: 'success', error: '' };
    case 'LOAD_ERROR':
      return { ...state, status: 'error', error: action.payload };
    case 'ADD':
      return { ...state, coffees: [action.payload, ...state.coffees] };
    case 'UPDATE':
      return {
        ...state,
        coffees: state.coffees.map((coffee) =>
          coffee.id === action.payload.id ? action.payload : coffee
        )
      };
    case 'DELETE':
      return { ...state, coffees: state.coffees.filter((coffee) => coffee.id !== action.payload) };
    default:
      return state;
  }
}

export function CoffeeProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, initialState);

  const refresh = useCallback(async () => {
    try {
      const coffees = await coffeeApi.getAll();
      dispatch({ type: 'LOAD_SUCCESS', payload: coffees });
    } catch (error) {
      dispatch({
        type: 'LOAD_ERROR',
        payload: error instanceof Error ? error.message : 'Could not load the coffee catalogue.'
      });
    }
  }, []);

  useEffect(() => { refresh(); }, [refresh]);

  const addCoffee = useCallback(async (values) => {
    const created = await coffeeApi.create(values);
    dispatch({ type: 'ADD', payload: created });
    return created;
  }, []);

  const updateCoffee = useCallback(async (id, values) => {
    const updated = await coffeeApi.update(id, values);
    dispatch({ type: 'UPDATE', payload: updated });
    return updated;
  }, []);

  const deleteCoffee = useCallback(async (id) => {
    await coffeeApi.remove(id);
    dispatch({ type: 'DELETE', payload: id });
  }, []);

  const value = useMemo(() => ({
    ...state, refresh, addCoffee, updateCoffee, deleteCoffee
  }), [state, refresh, addCoffee, updateCoffee, deleteCoffee]);

  return <CoffeeContext.Provider value={value}>{children}</CoffeeContext.Provider>;
}

export function useCoffees() {
  const context = useContext(CoffeeContext);
  if (!context) throw new Error('useCoffees must be used inside CoffeeProvider');
  return context;
}
