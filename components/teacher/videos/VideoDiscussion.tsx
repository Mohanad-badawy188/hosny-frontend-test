"use client";

import { useState, useEffect } from "react";
import { MessageSquare, Trash2, Edit, X, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { Comment as CourseComment, Lesson } from "@/types/course";
import {
  createComment,
  getLessonComments,
  updateComment,
  deleteComment,
  type CreateCommentData,
  type UpdateCommentData,
} from "@/server-actions/course";
import ConfirmDeleteModal from "@/components/modals/confirmDeleteModal";
import { toast } from "react-toastify";

interface VideoDiscussionProps {
  currentLesson: Lesson | null;
  onCommentsCountChange: (count: number) => void;
}

export default function VideoDiscussion({
  currentLesson,
  onCommentsCountChange,
}: VideoDiscussionProps) {
  const [comments, setComments] = useState<CourseComment[]>([]);
  const [newComment, setNewComment] = useState("");
  const [replyText, setReplyText] = useState("");
  const [replyingTo, setReplyingTo] = useState<string | null>(null);
  const [editingComment, setEditingComment] = useState<string | null>(null);
  const [editText, setEditText] = useState("");
  const [loading, setLoading] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [deleteModalOpen, setDeleteModalOpen] = useState(false);
  const [commentToDelete, setCommentToDelete] = useState<string | null>(null);

  // Calculate total comments count (including replies)
  const calculateTotalComments = (commentsList: CourseComment[]) => {
    return commentsList.reduce((total, comment) => {
      return total + 1 + (comment.childrenComment?.length || 0);
    }, 0);
  };

  // Update comments count whenever comments change
  useEffect(() => {
    const totalCount = calculateTotalComments(comments);
    onCommentsCountChange(totalCount);
  }, [comments, onCommentsCountChange]);

  // Fetch comments when lesson changes
  useEffect(() => {
    if (currentLesson?.id) {
      fetchComments();
    }
  }, [currentLesson?.id]);

  const fetchComments = async () => {
    if (!currentLesson?.id) return;

    setLoading(true);
    try {
      const fetchedComments = await getLessonComments(currentLesson.id);
      setComments(fetchedComments);
    } catch (error) {
      toast.error("فشل في تحميل التعليقات");
    } finally {
      setLoading(false);
    }
  };

  const handleAddComment = async () => {
    if (!newComment.trim() || !currentLesson?.id) return;

    setSubmitting(true);
    try {
      const commentData: CreateCommentData = {
        content: newComment.trim(),
      };

      const newCommentData = await createComment(currentLesson.id, commentData);
      setComments((prev) => [newCommentData, ...prev]);
      setNewComment("");
      toast.success("تم إرسال التعليق بنجاح");
    } catch (error) {
      toast.error("فشل في إرسال التعليق");
    } finally {
      setSubmitting(false);
    }
  };

  const handleAddReply = async (parentCommentId: string) => {
    if (!replyText.trim() || !currentLesson?.id) return;

    setSubmitting(true);
    try {
      const commentData: CreateCommentData = {
        content: replyText.trim(),
        parentCommentId,
      };

      const newReply = await createComment(currentLesson.id, commentData);

      // Update the parent comment to include the new reply
      setComments((prev) =>
        prev.map((comment) => {
          if (comment.id === parentCommentId) {
            return {
              ...comment,
              childrenComment: [...(comment.childrenComment || []), newReply],
            };
          }
          return comment;
        })
      );

      setReplyText("");
      setReplyingTo(null);

      toast.success("تم إرسال الرد بنجاح");
    } catch (error) {
      toast.error("فشل في إرسال الرد");
    } finally {
      setSubmitting(false);
    }
  };

  const handleUpdateComment = async (commentId: string) => {
    if (!editText.trim()) return;

    setSubmitting(true);
    try {
      const updateData: UpdateCommentData = {
        content: editText.trim(),
      };

      const updatedComment = await updateComment(commentId, updateData);

      // Update the comment in the list
      setComments((prev) =>
        prev.map((comment) => {
          if (comment.id === commentId) {
            return { ...comment, ...updatedComment };
          }
          // Also check in replies
          if (comment.childrenComment) {
            return {
              ...comment,
              childrenComment: comment.childrenComment.map((reply) =>
                reply.id === commentId ? { ...reply, ...updatedComment } : reply
              ),
            };
          }
          return comment;
        })
      );

      setEditingComment(null);
      setEditText("");

      toast.success("تم تحديث التعليق بنجاح");
    } catch (error) {
      toast.error("فشل في تحديث التعليق");
    } finally {
      setSubmitting(false);
    }
  };

  const handleDeleteComment = async (commentId: string) => {
    setCommentToDelete(commentId);
    setDeleteModalOpen(true);
  };

  const confirmDelete = async () => {
    if (!commentToDelete) return;

    setSubmitting(true);
    try {
      await deleteComment(commentToDelete);

      // Remove the comment from the list (handles both top-level comments and replies)
      setComments(
        (prev) =>
          prev
            .map((comment) => {
              // If this is the comment to delete, remove it
              if (comment.id === commentToDelete) {
                return null;
              }
              // If this comment has replies, check if any reply needs to be deleted
              if (comment.childrenComment) {
                return {
                  ...comment,
                  childrenComment: comment.childrenComment.filter(
                    (reply) => reply.id !== commentToDelete
                  ),
                };
              }
              return comment;
            })
            .filter(Boolean) as CourseComment[]
      );

      toast.success("تم حذف التعليق بنجاح");
    } catch (error) {
      toast.error("فشل في حذف التعليق");
    } finally {
      setSubmitting(false);
      setDeleteModalOpen(false);
      setCommentToDelete(null);
    }
  };

  const startEditing = (comment: CourseComment) => {
    setEditingComment(comment.id);
    setEditText(comment.content);
  };

  const cancelEditing = () => {
    setEditingComment(null);
    setEditText("");
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("ar-EG", {
      year: "numeric",
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  if (!currentLesson) return null;

  return (
    <Card className="border-gray-200 shadow-lg dark:border-border dark:bg-card">
      <CardContent className="p-6">
        {/* Add new comment */}
        <div className="mb-6">
          <Textarea
            placeholder="اكتب تعليقك أو سؤالك..."
            rows={3}
            className="border-gray-300 text-right dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-100"
            value={newComment}
            onChange={(e) => setNewComment(e.target.value)}
            disabled={submitting}
          />
          <div className="flex justify-end mt-3">
            <Button
              onClick={handleAddComment}
              disabled={!newComment.trim() || submitting}
              className="text-white"
              style={{ backgroundColor: '#873b6f' }}
              onMouseEnter={(e) => {
                if (!e.currentTarget.disabled) {
                  e.currentTarget.style.backgroundColor = '#7a3563';
                }
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = '#873b6f';
              }}
            >
              <MessageSquare className="w-4 h-4 mr-1" />
              <span className="font-medium" style={{fontFamily: 'Makdessi, Arial, Helvetica, sans-serif', fontWeight: 500, lineHeight: '1.6', wordBreak: 'keep-all', overflowWrap: 'break-word', WebkitFontSmoothing: 'antialiased', textRendering: 'optimizeLegibility', unicodeBidi: 'embed', fontFeatureSettings: '"liga" 1, "kern" 1, "calt" 1'}}>{submitting ? "جاري الإرسال..." : "إرسال التعليق"}</span>
            </Button>
          </div>
        </div>

        {/* Comments list */}
        <div className="space-y-4">
          {loading ? (
            <div className="text-center py-8 text-gray-500 dark:text-zinc-400">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-[#c44c6b] mx-auto mb-4"></div>
              <p className="font-medium" style={{fontFamily: 'Makdessi, Arial, Helvetica, sans-serif', fontWeight: 500, lineHeight: '1.6', wordBreak: 'keep-all', overflowWrap: 'break-word', WebkitFontSmoothing: 'antialiased', textRendering: 'optimizeLegibility', unicodeBidi: 'embed', fontFeatureSettings: '"liga" 1, "kern" 1, "calt" 1'}}>جاري تحميل التعليقات...</p>
            </div>
          ) : comments.length === 0 ? (
            <div className="text-center py-4 text-gray-500 dark:text-zinc-400">
              <MessageSquare className="w-8 h-8 mx-auto mb-2 opacity-50" />
              <p className="text-sm font-medium" style={{fontFamily: 'Makdessi, Arial, Helvetica, sans-serif', fontWeight: 500, lineHeight: '1.6', wordBreak: 'keep-all', overflowWrap: 'break-word', WebkitFontSmoothing: 'antialiased', textRendering: 'optimizeLegibility', unicodeBidi: 'embed', fontFeatureSettings: '"liga" 1, "kern" 1, "calt" 1'}}>لا توجد تعليقات بعد</p>
              <p className="text-xs mt-1 font-medium" style={{fontFamily: 'Makdessi, Arial, Helvetica, sans-serif', fontWeight: 500, lineHeight: '1.6', wordBreak: 'keep-all', overflowWrap: 'break-word', WebkitFontSmoothing: 'antialiased', textRendering: 'optimizeLegibility', unicodeBidi: 'embed', fontFeatureSettings: '"liga" 1, "kern" 1, "calt" 1'}}>كن أول من يعلق على هذا الدرس</p>
            </div>
          ) : (
            comments.map((comment) => (
              <div key={comment.id} className="space-y-3">
                {/* Main comment */}
                <div className="p-4 bg-gray-50 rounded-lg dark:bg-zinc-900">
                  <div className="flex items-start space-x-3 space-x-reverse">
                    <div className="w-8 h-8 bg-gradient-to-r from-[#c44c6b] to-[#ad445f] rounded-full flex-shrink-0 flex items-center justify-center text-white text-sm font-semibold">
                      {comment.user.firstName.charAt(0)}
                    </div>
                    <div className="flex-1 text-right">
                      <div className="flex items-center justify-between mb-1">
                        <div className="flex items-center space-x-2 space-x-reverse">
                          <span className="text-sm text-gray-600 dark:text-zinc-400">
                            {formatDate(comment.createdAt)}
                          </span>
                          <span className="font-semibold text-gray-900 dark:text-zinc-100">
                            {comment.user.firstName} {comment.user.lastName}
                          </span>
                        </div>
                        <div className="flex items-center space-x-1 space-x-reverse">
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => startEditing(comment)}
                            className="text-gray-500 hover:text-[#c44c6b] p-1 h-6 w-6"
                          >
                            <Edit className="w-3 h-3" />
                          </Button>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => handleDeleteComment(comment.id)}
                            className="text-gray-500 hover:text-red-500 p-1 h-6 w-6"
                          >
                            <Trash2 className="w-3 h-3" />
                          </Button>
                        </div>
                      </div>

                      {editingComment === comment.id ? (
                        <div className="space-y-2">
                          <Textarea
                            value={editText}
                            onChange={(e) => setEditText(e.target.value)}
                            className="border-gray-300 text-right dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-100"
                            rows={2}
                          />
                          <div className="flex justify-end space-x-2 space-x-reverse">
                            <Button
                              variant="outline"
                              size="sm"
                              onClick={cancelEditing}
                              className="border-gray-300"
                            >
                              <X className="w-3 h-3 ml-1" />
                              إلغاء
                            </Button>
                            <Button
                              size="sm"
                              onClick={() => handleUpdateComment(comment.id)}
                              disabled={!editText.trim() || submitting}
                              className="text-white"
                              style={{ backgroundColor: '#873b6f' }}
                              onMouseEnter={(e) => {
                                if (!e.currentTarget.disabled) {
                                  e.currentTarget.style.backgroundColor = '#7a3563';
                                }
                              }}
                              onMouseLeave={(e) => {
                                e.currentTarget.style.backgroundColor = '#873b6f';
                              }}
                            >
                              <Check className="w-3 h-3 ml-1" />
                              حفظ
                            </Button>
                          </div>
                        </div>
                      ) : (
                        <p className="text-gray-700 dark:text-zinc-200">{comment.content}</p>
                      )}

                      <div className="flex justify-end mt-2">
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() =>
                            setReplyingTo(
                              replyingTo === comment.id ? null : comment.id
                            )
                          }
                          style={{ color: '#873b6f' }}
                          onMouseEnter={(e) => {
                            e.currentTarget.style.color = '#7a3563';
                          }}
                          onMouseLeave={(e) => {
                            e.currentTarget.style.color = '#873b6f';
                          }}
                        >
                          رد
                        </Button>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Reply input */}
                {replyingTo === comment.id && (
                  <div className="mr-8 p-3 bg-white border border-gray-200 rounded-lg dark:bg-zinc-900 dark:border-zinc-700">
                    <Textarea
                      placeholder="اكتب ردك..."
                      rows={2}
                      className="border-gray-300 text-right mb-2 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-100"
                      value={replyText}
                      onChange={(e) => setReplyText(e.target.value)}
                      disabled={submitting}
                    />
                    <div className="flex justify-end space-x-2 space-x-reverse">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => {
                          setReplyingTo(null);
                          setReplyText("");
                        }}
                        className="border-gray-300"
                        disabled={submitting}
                      >
                        إلغاء
                      </Button>
                      <Button
                        size="sm"
                        onClick={() => handleAddReply(comment.id)}
                        disabled={!replyText.trim() || submitting}
                        className="text-white"
                        style={{ backgroundColor: '#873b6f' }}
                        onMouseEnter={(e) => {
                          if (!e.currentTarget.disabled) {
                            e.currentTarget.style.backgroundColor = '#7a3563';
                          }
                        }}
                        onMouseLeave={(e) => {
                          e.currentTarget.style.backgroundColor = '#873b6f';
                        }}
                      >
                        <span className="font-medium" style={{fontFamily: 'Makdessi, Arial, Helvetica, sans-serif', fontWeight: 500, lineHeight: '1.6', wordBreak: 'keep-all', overflowWrap: 'break-word', WebkitFontSmoothing: 'antialiased', textRendering: 'optimizeLegibility', unicodeBidi: 'embed', fontFeatureSettings: '"liga" 1, "kern" 1, "calt" 1'}}>{submitting ? "جاري الإرسال..." : "إرسال الرد"}</span>
                      </Button>
                    </div>
                  </div>
                )}

                {/* Replies */}
                {comment.childrenComment?.map((reply) => (
                  <div
                    key={reply.id}
                    className="mr-8 p-3 bg-white border border-gray-200 rounded-lg dark:bg-zinc-900 dark:border-zinc-700"
                  >
                    <div className="flex items-start space-x-3 space-x-reverse">
                      <div className="w-6 h-6 bg-gradient-to-r from-[#c44c6b] to-[#ad445f] rounded-full flex-shrink-0 flex items-center justify-center text-white text-xs font-semibold">
                        {reply.user.firstName.charAt(0)}
                      </div>
                      <div className="flex-1 text-right">
                        <div className="flex items-center justify-between mb-1">
                          <div className="flex items-center space-x-2 space-x-reverse">
                            <span className="text-sm text-gray-600 dark:text-zinc-400">
                              {formatDate(reply.createdAt)}
                            </span>
                            <span className="font-semibold text-gray-900 dark:text-zinc-100">
                              {reply.user.firstName} {reply.user.lastName}
                            </span>
                          </div>
                          <div className="flex items-center space-x-1 space-x-reverse">
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => startEditing(reply)}
                              className="text-gray-500 hover:text-[#c44c6b] p-1 h-5 w-5"
                            >
                              <Edit className="w-2.5 h-2.5" />
                            </Button>
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => handleDeleteComment(reply.id)}
                              className="text-gray-500 hover:text-red-500 p-1 h-5 w-5"
                            >
                              <Trash2 className="w-2.5 h-2.5" />
                            </Button>
                          </div>
                        </div>

                        {editingComment === reply.id ? (
                          <div className="space-y-2">
                            <Textarea
                              value={editText}
                              onChange={(e) => setEditText(e.target.value)}
                              className="border-gray-300 text-right dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-100"
                              rows={2}
                            />
                            <div className="flex justify-end space-x-2 space-x-reverse">
                              <Button
                                variant="outline"
                                size="sm"
                                onClick={cancelEditing}
                                className="border-gray-300"
                              >
                                <X className="w-2.5 h-2.5 ml-1" />
                                إلغاء
                              </Button>
                              <Button
                                size="sm"
                                onClick={() => handleUpdateComment(reply.id)}
                                disabled={!editText.trim() || submitting}
                                className="text-white"
                                style={{ backgroundColor: '#873b6f' }}
                                onMouseEnter={(e) => {
                                  if (!e.currentTarget.disabled) {
                                    e.currentTarget.style.backgroundColor = '#7a3563';
                                  }
                                }}
                                onMouseLeave={(e) => {
                                  e.currentTarget.style.backgroundColor = '#873b6f';
                                }}
                              >
                                <Check className="w-2.5 h-2.5 ml-1" />
                                حفظ
                              </Button>
                            </div>
                          </div>
                        ) : (
                          <p className="text-gray-700 dark:text-zinc-200">{reply.content}</p>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ))
          )}
        </div>
      </CardContent>

      <ConfirmDeleteModal
        isOpen={deleteModalOpen}
        onConfirm={confirmDelete}
        onClose={() => {
          setDeleteModalOpen(false);
          setCommentToDelete(null);
        }}
        title="حذف التعليق"
        description="هل أنت متأكد من حذف هذا التعليق؟ لا يمكن التراجع عن هذا الإجراء."
        confirmText="حذف التعليق"
        cancelText="إلغاء"
        isDeleting={submitting}
      />
    </Card>
  );
}
