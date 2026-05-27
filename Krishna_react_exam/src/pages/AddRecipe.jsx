import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { addRecipe } from "../../features/recipes/recipeSlice";
import toast from "react-hot-toast";

const AddRecipe = () => {

    const dispatch = useDispatch();

    const [title, setTitle] = useState("");
    const [ingredients, setIngredients] = useState("");
    const [category, setCategory] = useState("");

    const handleSubmit = (e) => {
        e.preventDefault();

        if (!title || !ingredients || !category) {
            toast.error('Fill all the fileds')
            return;
        }

        const newRecipe = {
            id: Date.now(),
            title,
            ingredients,
            category,
        };

        dispatch(addRecipe(newRecipe));

        toast.success("Recipe added successfully!");
        
        setTitle("");
        setIngredients("");
        setCategory("");
    };

    return (
        <div className="container mt-5">
            <h2>Add Recipe</h2>

            <form onSubmit={handleSubmit}>

                <input
                    type="text"
                    placeholder="Recipe Title"
                    className="form-control mb-3"
                    value={title}
                    onChange={(e) =>
                        setTitle(e.target.value)
                    }
                />

                <textarea
                    placeholder="Ingredients"
                    className="form-control mb-3"
                    value={ingredients}
                    onChange={(e) =>
                        setIngredients(e.target.value)
                    }
                />
                <select
                    className="form-select mb-3"
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                >
                    <option value="">Select Category</option>
                    <option value="Breakfast">Breakfast</option>
                    <option value="Lunch">Lunch</option>
                    <option value="Dinner">Dinner</option>
                    <option value="Dessert">Dessert</option>
                </select>
                <button className="btn btn-dark">
                    Add Recipe
                </button>
            </form>
        </div>

    );
};

export default AddRecipe;