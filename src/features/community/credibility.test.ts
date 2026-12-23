import { describe, expect, it } from '@jest/globals';

import {
  addMockForumReply,
  createMockForumPost,
  getMockForumReplies,
  markMockSolution,
  setMockVerified,
  toggleMockPostUpvote,
  toggleMockReplyUpvote,
} from '@/mocks/fixtures/forum';

import { authorBadge } from './format';

const asker = { id: 'asker', name: 'Asker', avatarUrl: null, role: 'student' };
const helper = { id: 'helper', name: 'Helper', avatarUrl: null, role: 'student' };
const code = (value: string) => expect.objectContaining({ code: value });

describe('forum credibility', () => {
  it('shows the strongest author badge', () => {
    expect(authorBadge({ role: 'admin', completedCourse: true })).toBe('Instructor');
    expect(authorBadge({ role: 'student', completedCourse: true })).toBe('Completed this course');
    expect(authorBadge({ role: 'student' })).toBeNull();
    expect(authorBadge(null)).toBeNull();
  });

  it('blocks self-votes and self-accepted solutions, and orders replies by trust', () => {
    const post = createMockForumPost({ title: 'Question', content: 'How does it work?' }, asker);
    const [plain, voted, verified, solution] = ['plain', 'voted', 'verified', 'solution'].map((content) =>
      addMockForumReply(post.id, { content }, helper),
    );
    const own = addMockForumReply(post.id, { content: 'my own' }, asker);

    expect(() => toggleMockPostUpvote(post.id, asker.id)).toThrow(code('CANNOT_VOTE_OWN_CONTENT'));
    expect(() => toggleMockReplyUpvote(plain.id, helper.id)).toThrow(code('CANNOT_VOTE_OWN_CONTENT'));
    expect(() => markMockSolution(own.id, post.id, asker.id)).toThrow(code('CANNOT_ACCEPT_OWN_REPLY'));
    expect(() => setMockVerified('replies', verified.id, true, 'student')).toThrow(code('FORBIDDEN'));

    toggleMockReplyUpvote(voted.id, asker.id);
    setMockVerified('replies', verified.id, true, 'admin');
    markMockSolution(solution.id, post.id, asker.id);
    expect(getMockForumReplies(post.id, asker.id).slice(0, 3).map((r) => r.content)).toEqual([
      'solution',
      'verified',
      'voted',
    ]);
  });
});
