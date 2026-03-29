const blogs = [];

function createPost(title, content) {
  const post = {
    id: blogs.length + 1,
    title: title,
    content: content,
  };
  blogs.push(post);
  console.log(`Post "${title}" created successfully!`);
}

function listPosts() {
  if (blogs.length === 0) {
    console.log("No posts yet.");
    return;
  }
  blogs.forEach(function (post) {
    console.log(`ID: ${post.id} | Title: ${post.title}`);
  });
}

function readPost(id) {
  const post = blogs.find(function (post) {
    return post.id === id;
  });
  if (!post) {
    console.log("Post not found.");
    return;
  }
  console.log(`Title: ${post.title}`);
  console.log(`Content: ${post.content}`);
}

function deletePost(id) {
  const index = blogs.findIndex(function (post) {
    return post.id === id;
  });
  if (index === -1) {
    console.log("Post not found.");
    return;
  }
  blogs.splice(index, 1);
  console.log("Post deleted successfully!");
}

// Test it
createPost("My First Post", "This is the content of my first post.");
createPost("My Second Post", "This is the content of my second post.");
listPosts();
readPost(1);
deletePost(1);
listPosts();
