import { CreatePlan } from 'features/plans/CreatePlan'
import { UpsertRecipe } from 'features/recipes/UpsertRecipe'
import React from 'react'
import { DialogOutlet, DialogProvider } from 'react-dialog-async'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Route, Routes } from 'react-router-dom'

import App from './App'
import RecipesContextProvider from './app/recipeContext'
import Groceries from './features/groceries/Groceries'
import Plan from './features/plans/Plan'
import Plans from './features/plans/Plans'
import Recipes from './features/recipes/Recipes'

const container = document.getElementById('root')
const root = createRoot(container!)

root.render(
  <React.StrictMode>
    <RecipesContextProvider>
      <DialogProvider>
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<App />}>
              <Route path="recipes/:id" element={<UpsertRecipe />} />
              <Route path="recipes/new" element={<UpsertRecipe />} />
              <Route path="recipes" element={<Recipes />} />
              <Route path="groceries" element={<Groceries />} />
              <Route path="plans" element={<Plans />} />
              <Route path="plans/:id" element={<Plan />} />
              <Route path="plans/new" element={<CreatePlan />} />
            </Route>
          </Routes>
        </BrowserRouter>
        <DialogOutlet />
      </DialogProvider>
    </RecipesContextProvider>
  </React.StrictMode>,
)
