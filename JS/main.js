

let recipes=[]
let loadingscreen =document.getElementById("loadingscreen");
getMeal('corn')
async function getMeal(meal){
   
   loadingscreen.classList.remove("d-none")

   // using fetch
   let x = await fetch(`https://forkify-api.herokuapp.com/api/search?q=${meal}`)
   let data = await x.json()
   recipes=data.recipes
   console.log(recipes);
   displayRecipies() 
   loadingscreen.classList.add("d-none")
   
   
}

function displayRecipies(){
   let box=''
   for (let i = 0 ; i < recipes.length ; i++){
      box +=`
         <div class="col-md-4">
               <div class="inner shadow rounded ">
                     <img class='w-100 src="${recipes[i].image_url}" alt="">
                     <div class="p-2">
                        <h4> ${recipes[i].title.split(' ',2).join(' ')} </h4>
                        <button onclick="showDetails(${recipes[i].recipe_id})" type="button" class="btn btn-primary w-100" data-bs-toggle="modal" data-bs-target="#exampleModal">
                           Show Details
                        </button>
                     </div>
               </div>
            </div>
      `
   }
   document.getElementById('myrow').innerHTML=box
   
}

// search

let searchInput=document.getElementById('searchInput');
searchInput.addEventListener('input',function(){
      
      getMeal(searchInput.value)
      if (searchInput.value == ''){
         getMeal('corn')
      }
   })


// modal
async function showDetails(id){
   let x = await fetch(`https://forkify-api.herokuapp.com/api/get?rId=${id}`)
   let data = await x.json()
   console.log(data);
   

   let box = ''
   box +=`
   <img class="w-100" src="${data.recipe.image_url}" alt="">
   <h4> ${data.recipe.title.split(' ',2).join(' ')} </h4>
       <p>${data.recipe.ingredients}</p>
   `
   document.getElementById('modal-body').innerHTML=box
}
