import { useDispatch, useSelector } from "react-redux";
import type { RootState, AppDispatch } from "./store";

// Same hooks, but TypeScript now knows the shape of `state`, so it autocompletes and checks it.
export const useAppDispatch = useDispatch.withTypes<AppDispatch>();
export const useAppSelector = useSelector.withTypes<RootState>();