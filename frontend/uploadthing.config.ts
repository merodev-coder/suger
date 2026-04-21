import { createUploadthing } from 'uploadthing/server';

export const f = createUploadthing({
  errorFormatter: (err) => {
    return {
      message: err.message,
      zodError: err.cause instanceof Error ? err.cause.message : null,
    };
  },
});
