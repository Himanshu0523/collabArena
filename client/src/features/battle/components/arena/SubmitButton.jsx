import Button from '@/shared/components/Button/Button';

export default function SubmitButton({ onSubmit, disabled }) {
  return (
    <Button
      variant={disabled ? 'secondary' : 'success'}
      onClick={onSubmit}
      disabled={disabled}
      size="md"
    >
      {disabled ? (
        <span className="flex items-center gap-2">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
          </svg>
          Submitted
        </span>
      ) : (
        <span className="flex items-center gap-2">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} 
                  d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
          </svg>
          Submit Solution
        </span>
      )}
    </Button>
  );
}