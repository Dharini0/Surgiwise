import React, { useState } from 'react';
import DashboardShell from '@/components/layout/DashboardShell';
import { useAppData } from '@/context/AppContext';
import { useAuth } from '@/context/AuthContext';
import { ThumbsUp, MessageCircle, Send, ChevronDown, ChevronUp } from 'lucide-react';

const PatientCommunity: React.FC = () => {
  const { user } = useAuth();
  const { communityPosts, addPost, likePost, addComment } = useAppData();
  const [newPost, setNewPost] = useState('');
  const [commentInputs, setCommentInputs] = useState<Record<string, string>>({});
  const [expandedComments, setExpandedComments] = useState<Record<string, boolean>>({});

  const handlePost = () => {
    if (!newPost.trim()) return;
    addPost({
      id: `cp-${Date.now()}`,
      authorName: user?.name || 'Patient',
      authorId: user?.id || 'p1',
      content: newPost.trim(),
      timestamp: new Date().toLocaleString(),
      likes: 0,
      comments: [],
      surgeryType: 'General',
    });
    setNewPost('');
  };

  const handleComment = (postId: string) => {
    const text = commentInputs[postId]?.trim();
    if (!text) return;
    addComment(postId, {
      id: `c-${Date.now()}`,
      authorName: user?.name || 'Patient',
      content: text,
      timestamp: new Date().toLocaleString(),
    });
    setCommentInputs(prev => ({ ...prev, [postId]: '' }));
    setExpandedComments(prev => ({ ...prev, [postId]: true }));
  };

  const toggleComments = (postId: string) => {
    setExpandedComments(prev => ({ ...prev, [postId]: !prev[postId] }));
  };

  return (
    <DashboardShell>
      <h1 className="text-2xl font-bold text-foreground">Peer Recovery Community</h1>

      <div className="card-medical">
        <textarea
          value={newPost}
          onChange={(e) => setNewPost(e.target.value)}
          className="input-medical min-h-[80px] resize-none mb-3"
          placeholder="Share your recovery experience..."
        />
        <div className="flex justify-end">
          <button onClick={handlePost} className="btn-primary gap-2" disabled={!newPost.trim()}>
            <Send size={14} /> Post Update
          </button>
        </div>
      </div>

      <div className="space-y-4">
        {communityPosts.map(post => (
          <div key={post.id} className="card-medical">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-8 h-8 rounded-full bg-primary/10 text-primary flex items-center justify-center text-xs font-bold">
                {post.authorName.split(' ').map(n => n[0]).join('').slice(0, 2)}
              </div>
              <div>
                <p className="text-sm font-medium text-foreground">{post.authorName}</p>
                <div className="flex items-center gap-2">
                  <span className="badge-status-primary">{post.surgeryType}</span>
                  <span className="text-xs text-muted-foreground">{post.timestamp}</span>
                </div>
              </div>
            </div>

            <p className="text-sm text-foreground leading-relaxed">{post.content}</p>

            <div className="flex items-center gap-4 mt-4 pt-3 border-t border-border">
              <button onClick={() => likePost(post.id)}
                className="flex items-center gap-1.5 text-sm text-muted-foreground hover:text-primary transition-colors">
                <ThumbsUp size={14} /> {post.likes}
              </button>
              <button onClick={() => toggleComments(post.id)}
                className="flex items-center gap-1.5 text-sm text-muted-foreground hover:text-primary transition-colors">
                <MessageCircle size={14} /> {post.comments.length}
                {post.comments.length > 0 && (expandedComments[post.id] ? <ChevronUp size={12} /> : <ChevronDown size={12} />)}
              </button>
            </div>

            {/* Comments */}
            {expandedComments[post.id] && post.comments.length > 0 && (
              <div className="mt-3 space-y-2">
                {post.comments.map(c => (
                  <div key={c.id} className="bg-muted/50 rounded-inner p-3">
                    <div className="flex items-center gap-2 mb-1">
                      <p className="text-xs font-medium text-foreground">{c.authorName}</p>
                      <span className="text-xs text-muted-foreground">{c.timestamp}</span>
                    </div>
                    <p className="text-sm text-muted-foreground">{c.content}</p>
                  </div>
                ))}
              </div>
            )}

            {/* Comment input */}
            <div className="mt-3 flex gap-2">
              <input
                value={commentInputs[post.id] || ''}
                onChange={(e) => setCommentInputs(prev => ({ ...prev, [post.id]: e.target.value }))}
                onKeyDown={(e) => e.key === 'Enter' && handleComment(post.id)}
                className="input-medical flex-1 py-2 text-sm"
                placeholder="Write a comment..."
              />
              <button onClick={() => handleComment(post.id)} className="btn-primary px-3 py-2">
                <Send size={14} />
              </button>
            </div>
          </div>
        ))}
      </div>
    </DashboardShell>
  );
};

export default PatientCommunity;
