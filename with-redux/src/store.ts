import { configureStore } from "@reduxjs/toolkit";
import profileReducer from "./profileSlice";

export const store = configureStore({
    reducer: {
        profile: profileReducer, // This key decides the path: state.profile.name
    }
});

export type RootState = ReturnType<typeof store.getState>;   // { profile: { name: string } }

export type AppDispatch = typeof store.dispatch;