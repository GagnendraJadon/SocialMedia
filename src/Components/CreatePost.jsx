import { useContext, useRef } from "react";
import { PostList } from "../store/post-list";

const CreatePost = () => {
  const { addPost } = useContext(PostList);
  const userIdElement = useRef();
  const postTitleElement = useRef();
  const postBodyElement = useRef();
  const reactionsElement = useRef();
  const tagsElement = useRef();
  const handleSubmit = (event) => {
    event.preventDefault();
    const userId = userIdElement.current.value;
    const postTitle = postTitleElement.current.value;
    const postBody = postBodyElement.current.value;
    const reactions = reactionsElement.current.value;
    const tags = tagsElement.current.value.split(" ");
    addPost(userId, postTitle, postBody, reactions, tags);

    userIdElement.current.value = " ";
    postTitleElement.current.value = " ";
    postBodyElement.current.value = " ";
    reactionsElement.current = " ";
    tagsElement.current.value = " ";
  };
  return (
    <form className="create-post" onSubmit={handleSubmit}>
      <div className="mb-3">
        <label htmlFor="userId" class="form-label">
          Enter your user ID.
        </label>
        <input
          type="text"
          ref={userIdElement}
          class="form-control"
          id="userId"
          placeholder="Your user Id."
        />
      </div>
      <div class="mb-3">
        <label htmlFor="title" className="form-label">
          Post Title
        </label>
        <input
          type="text"
          ref={postTitleElement}
          className="form-control"
          id="title"
          placeholder="How are you feeling today."
        />
      </div>
      <div className="mb-3">
        <label htmlFor="body" className="form-label">
          Post Content
        </label>
        <textarea
          type="text"
          ref={postBodyElement}
          row="4"
          className="form-control"
          id="body"
          placeholder="Tell us more about it."
        />
      </div>
      <div class="mb-3">
        <label htmlFor="reactions" class="form-label">
          Number of Reactions
        </label>
        <input
          type="text"
          ref={reactionsElement}
          class="form-control"
          id="reactions"
          placeholder="How many people reacted to this."
        />
      </div>
      <div class="mb-3">
        <label htmlFor="tags" class="form-label">
          Enter your hashtags
        </label>
        <input
          type="text"
          ref={tagsElement}
          class="form-control"
          id="reactions"
          placeholder="Please enter tags using space."
        />
      </div>

      <button type="submit" class="btn btn-primary">
        Post
      </button>
    </form>
  );
};
export default CreatePost;
