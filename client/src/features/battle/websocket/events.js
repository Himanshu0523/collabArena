export const BATTLE_EVENTS = {
  CONNECT: 'connect',
  DISCONNECT: 'disconnect',
  JOIN_BATTLE: 'join_battle',
  LEAVE_BATTLE: 'leave_battle',
  CODE_CHANGE: 'code_change',
  OPPONENT_CODE_UPDATE: 'opponent_code_update',
  SUBMIT_SOLUTION: 'submit_solution',
  SUBMISSION_RESULT: 'submission_result',
  OPPONENT_SUBMITTED: 'opponent_submitted',
  BATTLE_STATUS_CHANGE: 'battle_status_change',
  BATTLE_ENDED: 'battle_ended',
  TIMER_UPDATE: 'timer_update',
  CHAT_MESSAGE: 'chat_message',
  ERROR: 'error'
};

export const MATCH_EVENTS = {
  JOIN_QUEUE: 'join_queue',
  LEAVE_QUEUE: 'leave_queue',
  QUEUE_STATUS: 'queue_status',
  MATCH_FOUND: 'match_found',
  CHALLENGE_RECEIVED: 'challenge_received',
  QUEUE_TIMEOUT: 'queue_timeout'
};

export const BATTLE_STATUS = {
  WAITING: 'waiting',
  COUNTDOWN: 'countdown',
  IN_PROGRESS: 'in_progress',
  OPPONENT_SUBMITTED: 'opponent_submitted',
  SUBMITTED: 'submitted',
  ENDED: 'ended',
  CANCELLED: 'cancelled'
};