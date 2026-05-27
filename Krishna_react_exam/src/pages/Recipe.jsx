import React, { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { deleteRecipe } from "../../features/recipes/recipeSlice";
import toast from "react-hot-toast";

const Recipe = () => {
    const dispatch = useDispatch();

    const { recipes } = useSelector((state) => state.recipes);

    const [search, setSearch] = useState("");
    const [category, setCategory] = useState("All");
    const filteredRecipes = recipes
        .filter((item) => {
            return item.title.toLowerCase().includes(search.toLowerCase());
        })
        .filter((item) => {
            if (category === "All") return true;
            return item.category === category;
        });

    const handleDelete = (id) => {
        dispatch(deleteRecipe(id));
        toast.success("Recipe deleted!");
    };

    return (
        <div className="container mt-5">

            <h2 className="mb-3">All Recipes</h2>

            <div className="row mb-4">
                <div className="col-md-4 mb-2">
                    <input
                        type="text"
                        className="form-control"
                        placeholder="Search recipe..."
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                    />
                </div>
                <div className="col-md-4 mb-2">
                    <select
                        className="form-control"
                        value={category}
                        onChange={(e) => setCategory(e.target.value)}
                    >
                        <option value="All">All Categories</option>
                        <option value="Breakfast">Breakfast</option>
                        <option value="Lunch">Lunch</option>
                        <option value="Dinner">Dinner</option>
                        <option value="Dessert">Dessert</option>
                    </select>
                </div>

            </div>

            <div className="row">
                {filteredRecipes.map((item) => (
                    <div className="col-md-4 mb-3" key={item.id}>
                        <div className="card p-3 shadow">

                            <h4>{item.title}</h4>

                            <p>{item.ingredients}</p>

                            <p><b>Category:</b> {item.category}</p>

                            <button
                                className="btn btn-danger"
                                onClick={() => handleDelete(item.id)}
                            >
                                Delete
                            </button>

                        </div>
                    </div>
                ))}
            </div>

        </div>
    );
};

export default Recipe;