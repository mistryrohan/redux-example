import { createSlice, PayloadAction } from "@reduxjs/toolkit"

const initialState = { name: "" };

const profileSlice = createSlice({
    name: "profile",
    initialState,
    reducers: {
        // One reducer per way the state can change
        // action.payload is whatever we pass
        setName: (state, action: PayloadAction<string>) => {
            state.name = action.payload;
        }
    }
});

// export the action
export const { setName } = profileSlice.actions;

// export the reducer for the store
export default profileSlice.reducer;