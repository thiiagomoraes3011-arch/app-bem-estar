"use client";

import { useState, useEffect } from "react";
import { MessageSquare, ThumbsUp, Users, Plus, Send } from "lucide-react";

interface Post {
  id: string;
  author: string;
  content: string;
  timestamp: Date;
  likes: number;
  replies: Reply[];
  category: string;
}

interface Reply {
  id: string;
  author: string;
  content: string;
  timestamp: Date;
}

export default function Community() {
  const [posts, setPosts] = useState<Post[]>([]);
  const [showNewPost, setShowNewPost] = useState(false);
  const [newPostContent, setNewPostContent] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [replyingTo, setReplyingTo] = useState<string | null>(null);
  const [replyContent, setReplyContent] = useState("");
  const [userName, setUserName] = useState("");

  const categories = [
    { id: "all", label: "Todos", color: "gray" },
    { id: "anxiety", label: "Ansiedade", color: "blue" },
    { id: "addiction", label: "Vícios", color: "purple" },
    { id: "motivation", label: "Motivação", color: "green" },
    { id: "success", label: "Conquistas", color: "orange" },
  ];

  useEffect(() => {
    const storedPosts = localStorage.getItem("communityPosts");
    const storedName = localStorage.getItem("userName") || "Anônimo";
    setUserName(storedName);

    if (storedPosts) {
      const parsed = JSON.parse(storedPosts);
      setPosts(
        parsed.map((post: any) => ({
          ...post,
          timestamp: new Date(post.timestamp),
          replies: post.replies.map((reply: any) => ({
            ...reply,
            timestamp: new Date(reply.timestamp),
          })),
        }))
      );
    } else {
      // Sample posts
      const samplePosts: Post[] = [
        {
          id: "1",
          author: "Maria S.",
          content:
            "Hoje completei 30 dias sem fumar! Não foi fácil, mas cada dia fica mais leve. Para quem está começando: não desista, vale muito a pena! 💪",
          timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000),
          likes: 12,
          replies: [
            {
              id: "r1",
              author: "João P.",
              content: "Parabéns! Você é uma inspiração! 🎉",
              timestamp: new Date(Date.now() - 1 * 60 * 60 * 1000),
            },
          ],
          category: "success",
        },
        {
          id: "2",
          author: "Carlos M.",
          content:
            "Alguém tem dicas para lidar com ansiedade antes de dormir? Tenho tido dificuldades ultimamente.",
          timestamp: new Date(Date.now() - 5 * 60 * 60 * 1000),
          likes: 5,
          replies: [],
          category: "anxiety",
        },
      ];
      setPosts(samplePosts);
    }
  }, []);

  useEffect(() => {
    if (posts.length > 0) {
      localStorage.setItem("communityPosts", JSON.stringify(posts));
    }
  }, [posts]);

  const createPost = () => {
    if (!newPostContent.trim()) return;

    const newPost: Post = {
      id: Date.now().toString(),
      author: userName,
      content: newPostContent,
      timestamp: new Date(),
      likes: 0,
      replies: [],
      category: selectedCategory === "all" ? "motivation" : selectedCategory,
    };

    setPosts([newPost, ...posts]);
    setNewPostContent("");
    setShowNewPost(false);
  };

  const likePost = (postId: string) => {
    setPosts(
      posts.map((post) =>
        post.id === postId ? { ...post, likes: post.likes + 1 } : post
      )
    );
  };

  const addReply = (postId: string) => {
    if (!replyContent.trim()) return;

    const newReply: Reply = {
      id: Date.now().toString(),
      author: userName,
      content: replyContent,
      timestamp: new Date(),
    };

    setPosts(
      posts.map((post) =>
        post.id === postId
          ? { ...post, replies: [...post.replies, newReply] }
          : post
      )
    );

    setReplyContent("");
    setReplyingTo(null);
  };

  const filteredPosts =
    selectedCategory === "all"
      ? posts
      : posts.filter((post) => post.category === selectedCategory);

  const getCategoryColor = (category: string) => {
    const cat = categories.find((c) => c.id === category);
    return cat?.color || "gray";
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-gray-800">Comunidade</h2>
          <p className="text-gray-600 mt-1">
            Conecte-se e compartilhe sua jornada
          </p>
        </div>
        <button
          onClick={() => setShowNewPost(!showNewPost)}
          className="flex items-center justify-center gap-2 px-6 py-3 bg-gradient-to-r from-blue-400 to-green-400 text-white rounded-lg hover:shadow-lg transition-all"
        >
          <Plus className="w-5 h-5" />
          <span className="font-medium">Nova Publicação</span>
        </button>
      </div>

      {/* Category Filter */}
      <div className="flex flex-wrap gap-2">
        {categories.map((category) => (
          <button
            key={category.id}
            onClick={() => setSelectedCategory(category.id)}
            className={`px-4 py-2 rounded-lg font-medium transition-all ${
              selectedCategory === category.id
                ? `bg-${category.color}-500 text-white shadow-md`
                : `bg-${category.color}-100 text-${category.color}-700 hover:bg-${category.color}-200`
            }`}
          >
            {category.label}
          </button>
        ))}
      </div>

      {/* New Post Form */}
      {showNewPost && (
        <div className="bg-white rounded-xl p-6 shadow-lg border-2 border-blue-100">
          <h3 className="text-xl font-bold text-gray-800 mb-4">
            Compartilhe com a comunidade
          </h3>
          <textarea
            value={newPostContent}
            onChange={(e) => setNewPostContent(e.target.value)}
            placeholder="O que você gostaria de compartilhar? Suas conquistas, desafios ou palavras de apoio..."
            className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-blue-400 focus:outline-none resize-none mb-4"
            rows={4}
          />
          <div className="flex gap-3">
            <button
              onClick={createPost}
              className="flex-1 px-6 py-3 bg-gradient-to-r from-blue-400 to-green-400 text-white rounded-lg hover:shadow-lg transition-all"
            >
              Publicar
            </button>
            <button
              onClick={() => setShowNewPost(false)}
              className="px-6 py-3 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition-colors"
            >
              Cancelar
            </button>
          </div>
        </div>
      )}

      {/* Posts */}
      <div className="space-y-4">
        {filteredPosts.length === 0 ? (
          <div className="bg-white rounded-xl p-12 text-center shadow-md">
            <Users className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-gray-800 mb-2">
              Nenhuma publicação ainda
            </h3>
            <p className="text-gray-600">
              Seja o primeiro a compartilhar algo com a comunidade!
            </p>
          </div>
        ) : (
          filteredPosts.map((post) => (
            <div
              key={post.id}
              className="bg-white rounded-xl p-6 shadow-md hover:shadow-lg transition-shadow"
            >
              {/* Post Header */}
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-gradient-to-br from-blue-400 to-green-400 rounded-full flex items-center justify-center text-white font-bold">
                    {post.author.charAt(0).toUpperCase()}
                  </div>
                  <div>
                    <p className="font-semibold text-gray-800">{post.author}</p>
                    <p className="text-xs text-gray-500">
                      {post.timestamp.toLocaleString("pt-BR")}
                    </p>
                  </div>
                </div>
                <span
                  className={`px-3 py-1 bg-${getCategoryColor(
                    post.category
                  )}-100 text-${getCategoryColor(
                    post.category
                  )}-700 text-xs font-medium rounded-full`}
                >
                  {categories.find((c) => c.id === post.category)?.label}
                </span>
              </div>

              {/* Post Content */}
              <p className="text-gray-700 leading-relaxed mb-4">{post.content}</p>

              {/* Post Actions */}
              <div className="flex items-center gap-4 pb-4 border-b border-gray-100">
                <button
                  onClick={() => likePost(post.id)}
                  className="flex items-center gap-2 text-gray-600 hover:text-blue-500 transition-colors"
                >
                  <ThumbsUp className="w-5 h-5" />
                  <span className="text-sm font-medium">{post.likes}</span>
                </button>
                <button
                  onClick={() =>
                    setReplyingTo(replyingTo === post.id ? null : post.id)
                  }
                  className="flex items-center gap-2 text-gray-600 hover:text-green-500 transition-colors"
                >
                  <MessageSquare className="w-5 h-5" />
                  <span className="text-sm font-medium">
                    {post.replies.length}
                  </span>
                </button>
              </div>

              {/* Replies */}
              {post.replies.length > 0 && (
                <div className="mt-4 space-y-3">
                  {post.replies.map((reply) => (
                    <div key={reply.id} className="flex gap-3 pl-4">
                      <div className="w-8 h-8 bg-gradient-to-br from-green-400 to-blue-400 rounded-full flex items-center justify-center text-white text-sm font-bold flex-shrink-0">
                        {reply.author.charAt(0).toUpperCase()}
                      </div>
                      <div className="flex-1 bg-gray-50 rounded-lg p-3">
                        <div className="flex items-center justify-between mb-1">
                          <p className="font-medium text-sm text-gray-800">
                            {reply.author}
                          </p>
                          <p className="text-xs text-gray-500">
                            {reply.timestamp.toLocaleTimeString("pt-BR", {
                              hour: "2-digit",
                              minute: "2-digit",
                            })}
                          </p>
                        </div>
                        <p className="text-sm text-gray-700">{reply.content}</p>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {/* Reply Form */}
              {replyingTo === post.id && (
                <div className="mt-4 flex gap-2">
                  <input
                    type="text"
                    value={replyContent}
                    onChange={(e) => setReplyContent(e.target.value)}
                    onKeyPress={(e) => e.key === "Enter" && addReply(post.id)}
                    placeholder="Escreva uma resposta..."
                    className="flex-1 px-4 py-2 border-2 border-gray-200 rounded-lg focus:border-blue-400 focus:outline-none"
                  />
                  <button
                    onClick={() => addReply(post.id)}
                    className="px-4 py-2 bg-green-400 text-white rounded-lg hover:bg-green-500 transition-colors"
                  >
                    <Send className="w-5 h-5" />
                  </button>
                </div>
              )}
            </div>
          ))
        )}
      </div>
    </div>
  );
}
