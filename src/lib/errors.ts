/**
 * Friendly error messages for `ApiError.code` values returned by the backend.
 * Centralised so the UI can show a clear, user-facing string without knowing
 * the wire format. See docs/API.md §1 for the full list of error codes.
 */

export type FriendlyErrorCode =
  | 'RATE_LIMITED'
  | 'AI_SUMMARY_ERROR'
  | 'UNAUTHENTICATED'
  | 'FORBIDDEN'
  | 'INSUFFICIENT_PERMISSIONS'
  | 'NOT_FOUND'
  | 'VALIDATION_ERROR'
  | 'USERNAME_TAKEN'
  | 'SIGNUP_FAILED'
  | 'RECAPTCHA_REQUIRED'
  | 'RECAPTCHA_FAILED'
  | 'PROFILE_CREATION_FAILED'
  | 'UPDATE_FAILED'
  | 'NOT_ENROLLED'
  | 'DEMO_MODE_READ_ONLY'
  | 'CONFLICT'
  | 'INTERNAL_ERROR'
  | 'NETWORK'
  | 'LESSON_NOT_FOUND'
  | 'COURSE_NOT_FOUND'
  | 'COURSE_CLOSED'
  | 'INVITATION_REQUIRED'
  | 'MAX_ATTEMPTS_EXCEEDED'
  | 'ALREADY_GRADED'
  | 'EMPTY_SUBMISSION'
  | 'FILE_TOO_LARGE'
  | 'UNSUPPORTED_MEDIA_TYPE'
  | 'UPLOAD_FAILED'
  | 'FORUM_POST_NOT_FOUND'
  | 'FORUM_REPLY_NOT_FOUND'
  | 'CANNOT_VOTE_OWN_CONTENT'
  | 'CANNOT_ACCEPT_OWN_REPLY'
  | 'TICKET_NOT_FOUND'
  | 'CERTIFICATE_NOT_FOUND'
  | 'INVALID_CREDENTIALS'
  | 'EMAIL_NOT_CONFIRMED'
  | 'INVALID_CODE'
  | 'ALREADY_ENROLLED'
  | 'PAYMENT_REQUIRED'
  | 'CAPACITY_REACHED'
  | 'QUIZ_NOT_FOUND'
  | 'NOT_ENROLLED_IN_COURSE'
  | 'UNKNOWN';

const messages: Record<FriendlyErrorCode, string> = {
  RATE_LIMITED: 'Too many attempts, please try again in a few minutes.',
  AI_SUMMARY_ERROR: 'We couldn’t make a summary right now. Try again in a minute.',
  UNAUTHENTICATED: 'Please sign in to continue.',
  FORBIDDEN: 'You don’t have access to this.',
  INSUFFICIENT_PERMISSIONS: 'You don’t have permission to do that.',
  NOT_FOUND: 'We couldn’t find what you were looking for.',
  VALIDATION_ERROR: 'Some fields need your attention.',
  USERNAME_TAKEN: 'That username is already taken.',
  SIGNUP_FAILED: 'We couldn’t create your account. Please try again.',
  RECAPTCHA_REQUIRED: 'Please complete the captcha to continue.',
  RECAPTCHA_FAILED: 'Captcha verification failed. Please try again.',
  PROFILE_CREATION_FAILED: 'We couldn’t finish setting up your profile.',
  UPDATE_FAILED: 'We couldn’t save your changes. Please try again.',
  NOT_ENROLLED: 'Enroll in this course to continue.',
  DEMO_MODE_READ_ONLY: 'This is a read-only demo. Sign up to make changes.',
  CONFLICT: 'This conflicts with something that already exists.',
  INTERNAL_ERROR: 'Something went wrong on our end. Please try again.',
  NETWORK: 'No connection. Check your internet and try again.',
  LESSON_NOT_FOUND: 'We couldn’t find this lesson.',
  COURSE_NOT_FOUND: 'We couldn’t find this course.',
  COURSE_CLOSED: 'Enrollment for this course is closed.',
  INVITATION_REQUIRED: 'That invite code isn’t valid.',
  MAX_ATTEMPTS_EXCEEDED: 'You’ve used every attempt for this quiz.',
  ALREADY_GRADED: 'This assignment has already been graded.',
  EMPTY_SUBMISSION: 'Write an answer or attach a file.',
  FILE_TOO_LARGE: 'That file is too large.',
  UNSUPPORTED_MEDIA_TYPE: 'That file type isn’t supported.',
  UPLOAD_FAILED: 'The upload failed. Please try again.',
  FORUM_POST_NOT_FOUND: 'This post was removed or doesn’t exist.',
  FORUM_REPLY_NOT_FOUND: 'This reply was removed or doesn’t exist.',
  CANNOT_VOTE_OWN_CONTENT: 'You can’t upvote your own post or reply.',
  CANNOT_ACCEPT_OWN_REPLY: 'You can’t accept your own reply as the solution.',
  TICKET_NOT_FOUND: 'We couldn’t find this ticket.',
  CERTIFICATE_NOT_FOUND: 'No certificate found for this code.',
  INVALID_CREDENTIALS: 'Incorrect email or password.',
  EMAIL_NOT_CONFIRMED: 'Confirm your email address before signing in.',
  INVALID_CODE: 'That code is wrong or has expired.',
  ALREADY_ENROLLED: 'You’re already enrolled in this course.',
  PAYMENT_REQUIRED: 'This is a paid course. Get it on the web.',
  CAPACITY_REACHED: 'This course is full.',
  QUIZ_NOT_FOUND: 'This quiz isn’t available.',
  NOT_ENROLLED_IN_COURSE: 'Enroll in this course to comment.',
  UNKNOWN: 'Something went wrong. Please try again.',
};

export function friendlyError(code: string | null | undefined): string {
  if (!code) return messages.UNKNOWN;
  const known = (Object.keys(messages) as FriendlyErrorCode[]).includes(
    code as FriendlyErrorCode,
  );
  return known ? messages[code as FriendlyErrorCode] : messages.UNKNOWN;
}

export function isFieldError(
  code: string | null | undefined,
): code is 'VALIDATION_ERROR' {
  return code === 'VALIDATION_ERROR';
}
