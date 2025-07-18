"use client";

import { useState } from "react";
import { MessageSquare } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { Lesson } from "@/types/course";

interface VideoDiscussionProps {
  currentLesson: Lesson | null;
  videoComments: { [videoId: string]: any[] };
  onAddComment: (comment: string) => void;
  onAddReply: (commentId: number, reply: string) => void;
}

export default function VideoDiscussion({
  currentLesson,
  videoComments,
  onAddComment,
  onAddReply,
}: VideoDiscussionProps) {
  const [newComment, setNewComment] = useState("");
  const [replyText, setReplyText] = useState("");
  const [replyingTo, setReplyingTo] = useState<number | null>(null);

  const handleAddComment = () => {
    if (newComment.trim() && currentLesson) {
      onAddComment(newComment);
      setNewComment("");
    }
  };

  const handleAddReply = (commentId: number) => {
    if (replyText.trim() && currentLesson) {
      onAddReply(commentId, replyText);
      setReplyText("");
      setReplyingTo(null);
    }
  };

  if (!currentLesson) return null;

  const comments = videoComments[currentLesson.id] || [];

  return (
    <Card className="border-gray-200 shadow-lg">
      <CardContent className="p-6">
        <h3 className="text-lg font-bold text-gray-900 mb-4 text-right">
          مناقشة الدرس
        </h3>

        {/* Add new comment */}
        <div className="mb-6">
          <Textarea
            placeholder="اكتب تعليقك أو سؤالك..."
            rows={3}
            className="border-gray-300 text-right"
            value={newComment}
            onChange={(e) => setNewComment(e.target.value)}
          />
          <div className="flex justify-end mt-3">
            <Button
              onClick={handleAddComment}
              className="bg-gradient-to-r from-[#c44c6b] to-[#ad445f] hover:from-[#ad445f] hover:to-[#c44c6b] text-white"
            >
              <MessageSquare className="w-4 h-4 mr-1" />
              إرسال التعليق
            </Button>
          </div>
        </div>

        {/* Comments list */}
        <div className="space-y-4">
          {comments.length === 0 ? (
            <div className="text-center py-8 text-gray-500">
              <MessageSquare className="w-12 h-12 mx-auto mb-4 opacity-50" />
              <p>لا توجد تعليقات بعد</p>
              <p className="text-sm">كن أول من يعلق على هذا الدرس</p>
            </div>
          ) : (
            comments.map((comment) => (
              <div key={comment.id} className="space-y-3">
                {/* Main comment */}
                <div className="p-4 bg-gray-50 rounded-lg">
                  <div className="flex items-start space-x-3 space-x-reverse">
                    <div className="w-8 h-8 bg-gray-300 rounded-full flex-shrink-0"></div>
                    <div className="flex-1 text-right">
                      <div className="flex items-center space-x-2 space-x-reverse mb-1">
                        <span className="text-sm text-gray-600">
                          {comment.timestamp}
                        </span>
                        <span className="font-semibold text-gray-900">
                          {comment.author}
                        </span>
                      </div>
                      <p className="text-gray-700">{comment.content}</p>
                      <div className="flex justify-end mt-2">
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() =>
                            setReplyingTo(
                              replyingTo === comment.id ? null : comment.id
                            )
                          }
                          className="text-[#c44c6b] hover:text-[#ad445f]"
                        >
                          رد
                        </Button>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Reply input */}
                {replyingTo === comment.id && (
                  <div className="mr-8 p-3 bg-white border border-gray-200 rounded-lg">
                    <Textarea
                      placeholder="اكتب ردك..."
                      rows={2}
                      className="border-gray-300 text-right mb-2"
                      value={replyText}
                      onChange={(e) => setReplyText(e.target.value)}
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
                      >
                        إلغاء
                      </Button>
                      <Button
                        size="sm"
                        onClick={() => handleAddReply(comment.id)}
                        className="bg-gradient-to-r from-[#c44c6b] to-[#ad445f] hover:from-[#ad445f] hover:to-[#c44c6b] text-white"
                      >
                        إرسال الرد
                      </Button>
                    </div>
                  </div>
                )}

                {/* Replies */}
                {comment.replies?.map((reply: any) => (
                  <div
                    key={reply.id}
                    className="mr-8 p-3 bg-white border border-gray-200 rounded-lg"
                  >
                    <div className="flex items-start space-x-3 space-x-reverse">
                      <div className="w-6 h-6 bg-gray-300 rounded-full flex-shrink-0"></div>
                      <div className="flex-1 text-right">
                        <div className="flex items-center space-x-2 space-x-reverse mb-1">
                          <span className="text-sm text-gray-600">
                            {reply.timestamp}
                          </span>
                          <span className="font-semibold text-gray-900">
                            {reply.author}
                          </span>
                        </div>
                        <p className="text-gray-700">{reply.content}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ))
          )}
        </div>
      </CardContent>
    </Card>
  );
}
