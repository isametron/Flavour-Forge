document.getElementById('recipe-search-form').addEventListener('submit', function(event) {
    event.preventDefault();
    const mainIngredient = document.getElementById('main-ingredient').value;
    const dietType = document.getElementById('diet-type').value;

   
    function filterRecipeByDiet(recipe, dietType) {
        
        switch(dietType) {
            case 'Vegetarian':
                return recipe.vegetarian === true;
            case 'Vegan':
                return recipe.vegan === true;
            case 'Gluten Free':
                return recipe.glutenFree === true;
            case 'Ketogenic':
                return recipe.ketogenic === true;
            case 'Paleo':
                return recipe.paleo === true;
            default:
                return true;
        }
    }

   
    const apiUrl = `https://www.themealdb.com/api/json/v1/1/filter.php?i=${mainIngredient}`;

    fetch(apiUrl)
        .then(response => response.json())
        .then(data => {
            const recipeResults = document.getElementById('recipe-results');
            recipeResults.innerHTML = ''; 

            if (data.meals) {
                // Filter and limit results
                const filteredMeals = data.meals
                    .slice(0, 9) // Increased to 9 recipes
                    .filter(meal => dietType === '' || filterRecipeByDiet(meal, dietType));

                if (filteredMeals.length > 0) {
                    filteredMeals.forEach(meal => {
                        const recipeCard = `
                            <div class="col-md-4 mb-4">
                                <div class="card recipe-card" onclick="window.location.href='recipe.html?id=${meal.idMeal}'">
                                    <img src="${meal.strMealThumb}" class="card-img-top" alt="${meal.strMeal}">
                                    <div class="card-body">
                                        <h5 class="card-title">${meal.strMeal}</h5>
                                        <span class="badge bg-secondary">${dietType || 'Any Diet'}</span>
                                    </div>
                                </div>
                            </div>
                        `;
                        recipeResults.innerHTML += recipeCard;
                    });
                } else {
                    recipeResults.innerHTML = `
                        <div class="col-12 text-center">
                            <p class="alert alert-warning">No recipes found matching ${mainIngredient} for ${dietType} diet.</p>
                        </div>
                    `;
                }
            } else {
                recipeResults.innerHTML = `
                    <div class="col-12 text-center">
                        <p class="alert alert-warning">No recipes found with ${mainIngredient}.</p>
                    </div>
                `;
            }
        })
        .catch(error => {
            console.error('Error fetching recipes:', error);
            const recipeResults = document.getElementById('recipe-results');
            recipeResults.innerHTML = `
                <div class="col-12 text-center">
                    <p class="alert alert-danger">Unable to fetch recipes. Please try again later.</p>
                </div>
            `;
        });
});