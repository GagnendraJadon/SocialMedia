import "bootstrap/dist/css/bootstrap.min.css";
import "./App.css";
import Header from "./Components/Header";
import Footer from "./Components/Footer";
import Sidebar from "./Components/Sidebar";
import CreatePost from "./Components/CreatePost";
import Post from "./Components/Post";
import PostList from "./Components/PostList";
import { useState } from "react";
import PostListProvider from "./store/post-list";

function App() {
  const [selectedTab, setSelectedTab] = useState("Create Post");
  return (
    <>
      <PostListProvider>
        <div className="app-container">
          <Sidebar
            selectedTab={selectedTab}
            setSelectedTab={setSelectedTab}
          ></Sidebar>
          <div className="content">
            <Header></Header>
            {selectedTab === "Home" ? (
              <PostList></PostList>
            ) : (
              <CreatePost></CreatePost>
            )}
            <Footer></Footer>;
          </div>
        </div>
      </PostListProvider>
    </>
  );
}

export default App;
