# Task Completion Checklist

Before considering a task complete:

1.  **Build Verification**:
    - Run `npm run build` to ensure there are no TypeScript or build errors.
2.  **Visual Verification**:
    - If UI changes were made, verify them using the browser tool or request user review.
    - Check responsiveness (Mobile vs Desktop).
3.  **Code Consistency**:
    - Ensure new components follow the "Deep Midnight" design system.
    - Use `clsx`/`tailwind-merge` for class manipulation.
4.  **Clean Up**:
    - Remove specific User-side debug logs if added.
