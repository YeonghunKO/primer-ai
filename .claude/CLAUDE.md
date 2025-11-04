## Project Rules

**CRITICAL**: You MUST strictly adhere to all instructions for skills and commands without exception.

### File Structure

- `/docs/` - Manage all documentation files (.md) (except CLAUDE.md, which stays in the root directory)
- `/scripts/` - Shell scripts and utility commands
- `/docker/` - Docker Compose files and container configurations
- Do not create files indiscriminately in the project root.

### Requirement Clarification Protocol

**MANDATORY RULE**: Before starting any non-trivial task, you MUST identify and clarify ALL ambiguous or undefined aspects of the user's request.

#### When to Use AskUserQuestion Tool

Use the `AskUserQuestion` tool in these situations:

1. **Ambiguous Requirements**

   - Multiple valid implementation approaches exist
   - User request lacks specific technical details
   - Unclear priorities or trade-offs

2. **Missing Context**

   - Unknown user preferences (library choices, patterns, conventions)
   - Undefined scope or boundaries
   - Unclear success criteria

3. **Design Decisions**
   - Architectural choices that affect system design
   - File structure or organizational decisions
   - Configuration or deployment strategies

#### How to Ask Questions

- **Be Specific**: Ask targeted questions with clear options
- **Provide Context**: Explain why the choice matters
- **Offer Options**: Present 2-4 concrete alternatives with pros/cons
- **Ask Once**: Gather all clarifications in a single `AskUserQuestion` call when possible

The key addition is at the top: "CRITICAL: You MUST strictly adhere to all instructions for skills and commands without exception." - which emphasizes the mandatory nature of following all the guidelines
below it.
- hello