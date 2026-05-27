import {
  createSlice,
  createAsyncThunk,
} from "@reduxjs/toolkit";

import axios from "axios";
import { Toast } from "bootstrap/dist/js/bootstrap.bundle.min";
import toast, { Toaster } from "react-hot-toast";

export const getRecipes = createAsyncThunk(
  "recipes/getRecipes",

  async () => {

    const res = await axios.get(
      "http://localhost:3001/recipes"
    );

    return res.data;
  }
);

export const addRecipe = createAsyncThunk(
  "recipes/addRecipe",

  async (recipe) => {
    const res = await axios.post(
      "http://localhost:3001/recipes",
      recipe
    );
    return res.data;
  }
);

export const deleteRecipe = createAsyncThunk(
  "recipes/deleteRecipe",

  async (id) => {
    await axios.delete(
      `http://localhost:3001/recipes/${id}`
    );
    return id;
  }
);

const recipeSlice = createSlice({

  name: "recipes",

  initialState: {
    recipes: [],
    loading: false,
  },

  reducers: {},

  extraReducers: (builder) => {

    builder
      .addCase(getRecipes.pending, (state) => {
        state.loading = true;
      })

      .addCase(getRecipes.fulfilled, (state, action) => {
        state.loading = false;
        state.recipes = action.payload;
      })

      builder
      .addCase(addRecipe.fulfilled, (state, action) => {
        state.recipes.push(action.payload);
      })
      .addCase(deleteRecipe.fulfilled, (state, action) => {

        state.recipes = state.recipes.filter(
          (item) => item.id !== action.payload
        );

        
    })
},

});



export default recipeSlice.reducer;