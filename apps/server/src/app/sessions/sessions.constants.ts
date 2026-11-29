export const DEFAULT_SESSION_TITLE = 'New application';

export const FIRST_MESSAGE_PREFIX = 'Score my fit for this job:';

export const MESSAGE_ROLES = ['user', 'assistant'] as const;

export const JOB_DESCRIPTION_ALREADY_SAVED = {
  ok: false,
  reason: 'already-saved',
  message:
    'This application already has a job description, which stays. If the user means a different job, tell them to start a new application for it.',
  note: 'Already saved',
} as const;
