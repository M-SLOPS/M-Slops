// Load saved posts
let posts = JSON.parse(localStorage.getItem("posts")) || [];

function savePosts(){
    localStorage.setItem("posts", JSON.stringify(posts));
}

function submitPost(){

    let text = document.getElementById("postInput").value;

    if(text.trim() === ""){
        return;
    }

    posts.push(text);

    savePosts();

    document.getElementById("postInput").value = "";

    displayPosts();
}

function displayPosts(){

    const container = document.getElementById("postsContainer");

    container.innerHTML = "";

    for(let i = posts.length - 1; i >= 0; i--){

        const postDiv = document.createElement("div");

        postDiv.style.border = "1px solid black";
        postDiv.style.padding = "10px";
        postDiv.style.margin = "10px 0";

        postDiv.textContent = posts[i];

        container.appendChild(postDiv);
    }
}

displayPosts();