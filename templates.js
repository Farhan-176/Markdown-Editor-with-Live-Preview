// Professional Templates Library
const TEMPLATES = {
    'meeting-notes': `# Meeting Notes - [Meeting Title]

**Date:** ${new Date().toLocaleDateString()}
**Attendees:** 
- Name 1 (Role)
- Name 2 (Role)

## Agenda

1. Topic 1
2. Topic 2
3. Topic 3

## Discussion Points

### Topic 1: [Title]

**Discussion:**
- Point 1
- Point 2

**Decisions:**
- Decision 1
- Decision 2

**Action Items:**
- [ ] Task 1 - @Owner - Due: [Date]
- [ ] Task 2 - @Owner - Due: [Date]

### Topic 2: [Title]

**Discussion:**
- Point 1

**Decisions:**
- Decision 1

**Action Items:**
- [ ] Task 1 - @Owner - Due: [Date]

## Next Steps

1. Step 1
2. Step 2

## Next Meeting

**Date:** [Date]
**Focus:** [Topics]
`,

    'project-brief': `# Project Brief: [Project Name]

## Executive Summary

A concise overview of the project, its objectives, and expected outcomes.

## Problem Statement

Describe the problem or opportunity this project addresses.

## Objectives

- **Primary Goal:** Main objective
- **Secondary Goals:**
  - Goal 1
  - Goal 2
  - Goal 3

## Success Metrics

| Metric | Target | Measurement Method |
|--------|--------|-------------------|
| Metric 1 | Target value | How to measure |
| Metric 2 | Target value | How to measure |

## Stakeholders

| Name | Role | Responsibility |
|------|------|----------------|
| Name 1 | Project Sponsor | Approvals & Resources |
| Name 2 | Project Manager | Execution & Delivery |
| Name 3 | Tech Lead | Technical Direction |

## Scope

### In Scope
- Feature 1
- Feature 2
- Feature 3

### Out of Scope
- Item 1
- Item 2

## Timeline

- **Phase 1:** Planning & Design - [Dates]
- **Phase 2:** Development - [Dates]
- **Phase 3:** Testing - [Dates]
- **Phase 4:** Launch - [Dates]

## Budget

**Total Budget:** $[Amount]

| Category | Amount |
|----------|--------|
| Personnel | $[Amount] |
| Tools & Software | $[Amount] |
| Infrastructure | $[Amount] |

## Risks & Mitigation

| Risk | Impact | Probability | Mitigation Strategy |
|------|--------|-------------|---------------------|
| Risk 1 | High/Med/Low | High/Med/Low | Strategy |

## Assumptions

1. Assumption 1
2. Assumption 2
`,

    'sprint-planning': `# Sprint Planning - Sprint [Number]

**Sprint Duration:** ${new Date().toLocaleDateString()} - [End Date]
**Sprint Goal:** [Primary objective for this sprint]

## Team Capacity

| Team Member | Capacity (Story Points) | Availability |
|-------------|------------------------|-------------|
| Developer 1 | 20 | 100% |
| Developer 2 | 18 | 90% |
| Developer 3 | 20 | 100% |

**Total Capacity:** [Number] story points

## Sprint Backlog

### High Priority

- [ ] **[TICKET-001]** Feature Name - 8 points
  - Description: Brief description
  - Assignee: @Developer
  - Dependencies: None

- [ ] **[TICKET-002]** Feature Name - 5 points
  - Description: Brief description
  - Assignee: @Developer
  - Dependencies: TICKET-001

### Medium Priority

- [ ] **[TICKET-003]** Feature Name - 3 points
- [ ] **[TICKET-004]** Bug Fix - 2 points

### Low Priority (Stretch Goals)

- [ ] **[TICKET-005]** Enhancement - 5 points

## Technical Debt

- [ ] Refactor component X - 3 points
- [ ] Update dependencies - 2 points

## Definition of Done

- [ ] Code written and peer reviewed
- [ ] Unit tests written (>80% coverage)
- [ ] Integration tests passing
- [ ] Documentation updated
- [ ] Deployed to staging
- [ ] Product owner approval

## Sprint Ceremonies

- **Daily Standup:** 9:00 AM daily
- **Sprint Review:** [Date & Time]
- **Sprint Retrospective:** [Date & Time]

## Notes

- Important consideration 1
- Important consideration 2
`,

    'status-report': `# Status Report - Week of ${new Date().toLocaleDateString()}

**Project:** [Project Name]
**Reporting Period:** ${new Date().toLocaleDateString()} - [End Date]
**Submitted by:** [Your Name]

---

## 📊 Executive Summary

Brief overview of the week's progress and overall project health.

**Overall Status:** 🟢 On Track | 🟡 At Risk | 🔴 Delayed

---

## ✅ Completed This Week

### Major Accomplishments

1. **[Accomplishment 1]**
   - Description of what was completed
   - Impact: How this moves the project forward
   - Team members involved: @Name1, @Name2

2. **[Accomplishment 2]**
   - Description of what was completed
   - Impact: Positive outcome or benefit
   - Completed ahead of schedule

3. **[Accomplishment 3]**
   - Description and context
   - Key stakeholders: @Name

---

## 🚀 In Progress

### Current Focus Areas

| Task | Owner | Progress | Target Date | Status |
|------|-------|----------|-------------|--------|
| Task 1 | @Owner | 75% | [Date] | 🟢 On Track |
| Task 2 | @Owner | 50% | [Date] | 🟡 Needs Attention |
| Task 3 | @Owner | 25% | [Date] | 🟢 On Track |

---

## 📅 Planned for Next Week

### Priorities

1. **High Priority:**
   - [ ] Task 1 - Expected completion: [Date]
   - [ ] Task 2 - Dependencies: None
   - [ ] Task 3 - Requires approval from [Name]

2. **Medium Priority:**
   - [ ] Task 4
   - [ ] Task 5

3. **If Time Permits:**
   - [ ] Nice-to-have task 1
   - [ ] Technical debt item

---

## 🚧 Blockers & Risks

### Current Blockers

| Blocker | Impact | Action Needed | Owner |
|---------|--------|---------------|-------|
| [Description] | High/Med/Low | [What's needed to unblock] | @Name |

### Risks & Mitigation

- **Risk:** [Description of risk]
  - **Probability:** High/Medium/Low
  - **Impact:** High/Medium/Low
  - **Mitigation:** [Strategy to address]

---

## 📈 Metrics & KPIs

| Metric | Target | Actual | Trend |
|--------|--------|--------|-------|
| Velocity | 25 points | 28 points | ⬆️ Improving |
| Bug Count | <5 | 3 | ⬇️ Decreasing |
| Code Coverage | >80% | 85% | ➡️ Stable |

---

## 💡 Key Decisions Made

1. **Decision:** [What was decided]
   - **Rationale:** Why this decision was made
   - **Impact:** How this affects the project

---

## 🙋 Help Needed

- [ ] Need design review from @Designer
- [ ] Awaiting API specification from @Backend
- [ ] Budget approval required for [Item]

---

## 📝 Additional Notes

- Important update or context
- Team member out of office next week
- Upcoming deadline to be aware of

---

**Next Report:** [Date]
`,

    'one-on-one': `# 1-on-1 Meeting Notes

**Date:** ${new Date().toLocaleDateString()}
**Participants:** [Manager Name] & [Employee Name]
**Duration:** [30/60] minutes

---

## 🎯 Agenda

- [ ] Check-in on well-being
- [ ] Recent work & accomplishments
- [ ] Current challenges
- [ ] Career development
- [ ] Feedback exchange
- [ ] Action items from last meeting

---

## 💬 Discussion Topics

### How are you doing?

**Overall mood:** 😊 Great | 😐 Okay | 😟 Struggling

**Work-life balance:** [Discussion notes]

**Energy level:** High | Medium | Low

---

### Recent Work & Wins

**Accomplishments since last meeting:**
1. [Accomplishment 1] - [Impact/Recognition]
2. [Accomplishment 2]
3. [Accomplishment 3]

**What are you most proud of?**
[Employee's response]

**Positive feedback:**
- [Specific praise]
- [Recognition of good work]

---

### Current Projects & Priorities

| Project | Status | Confidence | Support Needed |
|---------|--------|------------|----------------|
| [Project 1] | On Track | High | None |
| [Project 2] | At Risk | Medium | [Specific help] |

**What's taking most of your time?**
[Response]

**Are priorities clear?**
[Yes/No - Discussion]

---

### Challenges & Blockers

**What's frustrating you right now?**
1. [Challenge 1]
   - **Impact:** [How it's affecting work]
   - **Manager support:** [What I can do to help]

2. [Challenge 2]
   - **Discussion:** [Notes]

**Technical blockers:**
- [Blocker] - Action: [Solution/Next steps]

**Team/Process issues:**
- [Issue] - Action: [How to address]

---

### Career Development

**Short-term goals (3-6 months):**
1. [Goal 1]
2. [Goal 2]

**Long-term aspirations:**
[Discussion about career path]

**Skills to develop:**
- [ ] [Skill 1] - Plan: [Training/Project/Mentoring]
- [ ] [Skill 2] - Plan: [How to build this skill]

**Growth opportunities:**
- [Opportunity to lead project X]
- [Chance to present at team meeting]
- [Stretch assignment idea]

---

### Feedback

**From Manager to Employee:**
- ✅ **Doing well:** [Specific examples]
- 💡 **Areas for growth:** [Constructive feedback]
- 🎯 **Suggestion:** [Actionable advice]

**From Employee to Manager:**
- **What's working:** [Positive feedback]
- **What could improve:** [Constructive feedback]
- **Support needed:** [Specific requests]

---

### Team & Company

**Team dynamics:**
[Discussion about collaboration, communication, etc.]

**Company updates:**
[Any company news or changes to discuss]

**Process improvements:**
- [Suggestion 1]
- [Suggestion 2]

---

## ✅ Action Items

| Action | Owner | Due Date | Priority |
|--------|-------|----------|----------|
| [Action 1] | [Name] | [Date] | High |
| [Action 2] | [Name] | [Date] | Medium |
| [Action 3] | [Name] | [Date] | Low |

---

## 📅 Next Meeting

**Date:** [Date]
**Focus Topics:**
- Follow up on action items
- [Specific topic to discuss]

---

## 📝 Private Notes

*[Manager's private notes - remove before sharing]*
`,

    'retrospective': `# Team Retrospective - [Sprint/Project Name]

**Date:** ${new Date().toLocaleDateString()}
**Timeframe Covered:** [Start Date] - [End Date]
**Participants:** [List team members]
**Facilitator:** [Name]

---

## 📊 Sprint/Project Overview

**Goal:** [What we set out to accomplish]

**Key Metrics:**
- Story Points Committed: [Number]
- Story Points Completed: [Number]
- Velocity: [Number]
- Bugs Found: [Number]
- Bugs Fixed: [Number]

---

## ✨ What Went Well

### Successes & Wins

1. **[Success 1]**
   - What happened: [Description]
   - Why it worked: [Reason]
   - Impact: [Positive outcome]
   - 👤 Kudos to: @TeamMember

2. **[Success 2]**
   - What happened: [Description]
   - Why it worked: [Reason]
   - Let's do more of this!

3. **[Success 3]**
   - What happened: [Description]
   - Team feedback: [Quotes/Comments]

### Positive Patterns

- ✅ [Pattern 1 - e.g., "Better communication in daily standups"]
- ✅ [Pattern 2 - e.g., "Pairing on complex tasks reduced bugs"]
- ✅ [Pattern 3 - e.g., "Early testing caught issues quickly"]

---

## 🔴 What Didn't Go Well

### Challenges & Pain Points

1. **[Challenge 1]**
   - What happened: [Description]
   - Impact: [How it affected the team/project]
   - Root cause: [Analysis]

2. **[Challenge 2]**
   - What happened: [Description]
   - Impact: [Effect on delivery/morale]

3. **[Challenge 3]**
   - What happened: [Description]
   - Pattern?: [Is this recurring?]

### Anti-Patterns

- ❌ [Anti-pattern 1 - e.g., "Last minute requirements changes"]
- ❌ [Anti-pattern 2 - e.g., "Meetings running over time"]
- ❌ [Anti-pattern 3 - e.g., "Unclear acceptance criteria"]

---

## 💡 Ideas & Suggestions

### What Should We Try?

1. **[Idea 1]**
   - Proposed by: @TeamMember
   - Expected benefit: [Outcome]
   - Effort required: Low/Medium/High
   - Priority: High/Medium/Low

2. **[Idea 2]**
   - Description: [What to do]
   - How to implement: [Steps]

3. **[Idea 3]**
   - Description: [Suggestion]
   - Alternative to: [Current practice]

---

## 🎯 Action Items

### Committed Changes

| Action | Owner | Due Date | Success Criteria |
|--------|-------|----------|------------------|
| [Action 1] | @Owner | [Date] | [How we'll measure success] |
| [Action 2] | @Owner | [Date] | [Measurable outcome] |
| [Action 3] | @Owner | [Date] | [What success looks like] |

### Start

- 🟢 [Start doing this]
- 🟢 [New practice to adopt]

### Stop

- 🔴 [Stop doing this]
- 🔴 [Practice to eliminate]

### Continue

- ➡️ [Keep doing this - it's working]
- ➡️ [Maintain this practice]

---

## 📈 Process Improvements

### Tools & Technology

- [Suggestion for better tooling]
- [Process automation idea]

### Communication

- [How to improve team communication]
- [Meeting efficiency suggestion]

### Development Practices

- [Code review improvements]
- [Testing strategy enhancement]

---

## 🏆 Shoutouts & Recognition

Give credit where credit is due:

- **@TeamMember1** - [What they did exceptionally well]
- **@TeamMember2** - [Recognition for going above and beyond]
- **@TeamMember3** - [Thank you for specific contribution]

---

## 📊 Sentiment Analysis

**Team Morale:** 😊 High | 😐 Medium | 😟 Low

**Energy Level:** ⚡ Energized | ➡️ Neutral | 🔋 Drained

**Confidence in next sprint:** 🟢 High | 🟡 Medium | 🔴 Low

---

## 📝 Parking Lot

*Topics that came up but need separate discussion:*

- [ ] [Topic 1] - Schedule follow-up with [Names]
- [ ] [Topic 2] - Needs input from [Stakeholder]
- [ ] [Topic 3] - Technical discussion needed

---

## 📅 Follow-up

**Next Retrospective:** [Date]

**Action Items Review:** [When we'll check progress]

**Continuous Improvement:** [How we'll track these changes]

---

*Remember: Focus on learning and improvement, not blame. Be honest, be kind, be constructive.*
`,

    'proposal': `# Business Proposal

## [Compelling Project Title]

**Prepared for:** [Client/Stakeholder Name]
**Prepared by:** [Your Name/Company]
**Date:** ${new Date().toLocaleDateString()}
**Valid Until:** [Expiration Date]

---

## Executive Summary

A brief, compelling overview of the proposal (2-3 paragraphs):

- The problem you're solving
- Your proposed solution
- Key benefits and expected outcomes
- Investment required and timeline

---

## Problem Statement

### Current Situation

Describe the client's current situation, challenges, or pain points:

- **Challenge 1:** [Description and impact]
- **Challenge 2:** [Description and impact]
- **Challenge 3:** [Description and impact]

### Business Impact

| Impact Area | Current State | Cost/Risk |
|-------------|--------------|-----------|
| Efficiency | [Description] | [Annual cost] |
| Revenue | [Description] | [Lost opportunity] |
| Customer Satisfaction | [Description] | [Impact metric] |

**Total Estimated Impact:** $[Amount] per year

---

## Proposed Solution

### Overview

[High-level description of your solution and how it addresses the problems]

### Approach

#### Phase 1: [Name] - [Duration]

**Objectives:**
- Objective 1
- Objective 2

**Deliverables:**
- ✅ Deliverable 1
- ✅ Deliverable 2
- ✅ Deliverable 3

#### Phase 2: [Name] - [Duration]

**Objectives:**
- Objective 1
- Objective 2

**Deliverables:**
- ✅ Deliverable 1
- ✅ Deliverable 2

#### Phase 3: [Name] - [Duration]

**Objectives:**
- Objective 1

**Deliverables:**
- ✅ Deliverable 1

---

## Key Benefits

### Quantifiable Benefits

1. **Increased Efficiency**
   - Reduce process time by [X]%
   - Save [X] hours per week
   - **ROI:** $[Amount] annually

2. **Cost Savings**
   - Eliminate [X] manual processes
   - Reduce overhead by $[Amount]
   - **ROI:** $[Amount] annually

3. **Revenue Growth**
   - Enable [X] new opportunities
   - Increase capacity by [X]%
   - **Projected Revenue:** $[Amount] annually

### Intangible Benefits

- ✨ Improved employee satisfaction
- ✨ Enhanced brand reputation
- ✨ Better customer experience
- ✨ Competitive advantage

---

## Timeline

\`\`\`
[Project Start] → Phase 1 → Phase 2 → Phase 3 → [Launch]
     Week 1         W2-4      W5-8      W9-12     Week 13
\`\`\`

| Milestone | Target Date | Status |
|-----------|-------------|--------|
| Kickoff | [Date] | Not Started |
| Phase 1 Complete | [Date] | Not Started |
| Phase 2 Complete | [Date] | Not Started |
| Final Delivery | [Date] | Not Started |

---

## Investment

### Pricing Breakdown

| Item | Description | Cost |
|------|-------------|------|
| Phase 1 | [Description] | $[Amount] |
| Phase 2 | [Description] | $[Amount] |
| Phase 3 | [Description] | $[Amount] |
| **Subtotal** | | **$[Amount]** |
| Additional Services | [Description] | $[Amount] |
| **Total Investment** | | **$[Amount]** |

### Payment Terms

- **Deposit:** [X]% ($[Amount]) upon contract signing
- **Phase 1:** [X]% ($[Amount]) upon completion
- **Phase 2:** [X]% ($[Amount]) upon completion
- **Final Payment:** [X]% ($[Amount]) upon project delivery

### ROI Analysis

**Total Investment:** $[Amount]
**Annual Benefit:** $[Amount]
**Payback Period:** [X] months
**3-Year ROI:** [X]%

---

## Why Choose Us

### Our Expertise

- ✅ [X] years of experience in [Industry]
- ✅ Successfully delivered [X] similar projects
- ✅ Average client satisfaction: [X]%
- ✅ [Relevant certification or award]

### Our Approach

- **Collaborative:** Work closely with your team
- **Transparent:** Regular updates and clear communication
- **Agile:** Flexible and responsive to changes
- **Results-Driven:** Focus on measurable outcomes

### Client Success Stories

> "[Testimonial from similar project]"
> — Client Name, Company

> "[Another testimonial]"
> — Client Name, Company

---

## Risk Mitigation

| Risk | Mitigation Strategy |
|------|---------------------|
| Timeline delays | Buffer time built in, daily progress tracking |
| Scope creep | Clear change management process |
| Technical challenges | Experienced team, proven technology |
| Resource availability | Dedicated team assigned |

---

## Terms & Conditions

### Scope

- Includes: [What's included]
- Excludes: [What's not included]
- Change requests: [How changes are handled]

### Deliverables

All deliverables will include:
- Source files and documentation
- Training materials
- [X] months of support

### Support & Maintenance

- **Support Period:** [Duration] of post-launch support included
- **Maintenance:** Available at $[Amount]/month after support period

---

## Next Steps

1. **Review Proposal:** [Date]
2. **Q&A Session:** [Date] (if needed)
3. **Contract Signing:** [Target Date]
4. **Project Kickoff:** [Target Date]

---

## Contact Information

**Primary Contact:** [Name]
**Email:** [email@example.com]
**Phone:** [Phone number]
**Office:** [Address]

---

**We look forward to partnering with you on this exciting project!**

*This proposal is valid until [Date]. After this date, pricing and availability may change.*
`,

    'decision-doc': `# Decision Document: [Decision Title]

**Decision ID:** DD-${Date.now().toString().slice(-6)}
**Date:** ${new Date().toLocaleDateString()}
**Status:** 🟡 Proposed | 🟢 Approved | 🔴 Rejected | ⏸️ Deferred
**Decision Maker(s):** [Names]
**Consulted:** [Names of people consulted]

---

## TL;DR

*One paragraph summary of the decision and rationale*

**Decision:** [What was decided in one sentence]
**Impact:** High | Medium | Low
**Reversibility:** Easy | Moderate | Difficult

---

## Context & Background

### Current Situation

Describe the current state and why a decision is needed:

- What problem are we solving?
- What opportunity are we pursuing?
- Why does this matter now?

### Relevant Information

- **Timeline Pressure:** [Any time constraints]
- **Budget Considerations:** $[Amount] available
- **Dependencies:** [What this decision depends on or affects]
- **Stakeholders:** [Who is impacted]

---

## Options Considered

### Option 1: [Name]

**Description:**
[Detailed description of this option]

**Pros:**
- ✅ Pro 1
- ✅ Pro 2
- ✅ Pro 3

**Cons:**
- ❌ Con 1
- ❌ Con 2
- ❌ Con 3

**Cost:** $[Amount]
**Time to Implement:** [Duration]
**Risk Level:** Low | Medium | High

---

### Option 2: [Name]

**Description:**
[Detailed description]

**Pros:**
- ✅ Pro 1
- ✅ Pro 2

**Cons:**
- ❌ Con 1
- ❌ Con 2

**Cost:** $[Amount]
**Time to Implement:** [Duration]
**Risk Level:** Low | Medium | High

---

### Option 3: [Name / Do Nothing]

**Description:**
[Detailed description]

**Pros:**
- ✅ Pro 1

**Cons:**
- ❌ Con 1
- ❌ Con 2

**Cost:** $[Amount]
**Time to Implement:** [Duration]
**Risk Level:** Low | Medium | High

---

## Comparison Matrix

| Criteria | Weight | Option 1 | Option 2 | Option 3 |
|----------|--------|----------|----------|----------|
| Cost | High | 7/10 | 5/10 | 9/10 |
| Time to Value | High | 8/10 | 6/10 | 3/10 |
| Technical Fit | Medium | 9/10 | 7/10 | 5/10 |
| Scalability | Medium | 8/10 | 9/10 | 4/10 |
| Team Expertise | Low | 7/10 | 5/10 | 8/10 |
| **Total Score** | | **78** | **64** | **58** |

---

## Decision

### Selected Option

**We have decided to pursue: Option [X] - [Name]**

### Rationale

Key reasons for this decision:

1. **Primary Reason:** [Explanation]
2. **Secondary Reason:** [Explanation]
3. **Additional Factor:** [Explanation]

### Trade-offs Accepted

We acknowledge these downsides but accept them because:

- [Trade-off 1] - Acceptable because [reason]
- [Trade-off 2] - Can be mitigated by [strategy]

---

## Implementation Plan

### Action Items

| Action | Owner | Due Date | Status |
|--------|-------|----------|--------|
| [Action 1] | @Owner | [Date] | Not Started |
| [Action 2] | @Owner | [Date] | Not Started |
| [Action 3] | @Owner | [Date] | Not Started |

### Success Criteria

We'll know this decision was successful when:

- [ ] [Measurable outcome 1]
- [ ] [Measurable outcome 2]
- [ ] [Measurable outcome 3]

### Timeline

- **Approval:** [Date]
- **Implementation Start:** [Date]
- **First Review:** [Date]
- **Expected Completion:** [Date]

---

## Risks & Mitigation

| Risk | Probability | Impact | Mitigation Strategy |
|------|-------------|--------|---------------------|
| [Risk 1] | High/Med/Low | High/Med/Low | [Strategy] |
| [Risk 2] | High/Med/Low | High/Med/Low | [Strategy] |

---

## Review & Feedback

### Stakeholder Input

**[Stakeholder 1] - [Role]:**
> [Their feedback or concerns]

**[Stakeholder 2] - [Role]:**
> [Their feedback or concerns]

### Open Questions

- [ ] [Question 1] - Owner: @Name - Due: [Date]
- [ ] [Question 2] - Owner: @Name - Due: [Date]

---

## Appendix

### Supporting Data

- [Link to research]
- [Link to competitive analysis]
- [Link to technical spike]

### Related Decisions

- [DD-XXXXX: Related decision]
- [DD-XXXXX: Dependency]

### Change Log

| Date | Change | Changed By |
|------|--------|------------|
| ${new Date().toLocaleDateString()} | Initial draft | [Name] |

---

**Review Date:** [Date 3-6 months from now]

*This decision should be reviewed and updated if circumstances change significantly.*
`,

    'performance-review': `# Performance Review - [Review Period]

**Employee:** [Employee Name]
**Position:** [Job Title]
**Manager:** [Manager Name]
**Review Period:** [Start Date] - [End Date]
**Review Date:** ${new Date().toLocaleDateString()}

---

## Executive Summary

*Brief overview of overall performance this period*

**Overall Rating:** ⭐⭐⭐⭐⭐ [X]/5
**Performance Level:** Exceeds Expectations | Meets Expectations | Needs Improvement

---

## Core Responsibilities

### [Responsibility 1: Job Function]

**Rating:** 5 | 4 | 3 | 2 | 1

**Accomplishments:**
- [Specific achievement 1]
- [Specific achievement 2]
- [Specific achievement 3]

**Key Results:**
- [Measurable outcome]
- [Quantifiable impact]

**Comments:**
[Detailed feedback on performance in this area]

---

### [Responsibility 2: Job Function]

**Rating:** 5 | 4 | 3 | 2 | 1

**Accomplishments:**
- [Specific achievement 1]
- [Specific achievement 2]

**Key Results:**
- [Measurable outcome]

**Comments:**
[Detailed feedback]

---

### [Responsibility 3: Job Function]

**Rating:** 5 | 4 | 3 | 2 | 1

**Accomplishments:**
- [Specific achievement 1]

**Comments:**
[Detailed feedback]

---

## Goal Achievement

### Goals from Last Review

| Goal | Target | Actual | Status |
|------|--------|--------|--------|
| [Goal 1] | [Target metric] | [Result] | ✅ Achieved |
| [Goal 2] | [Target metric] | [Result] | ⏸️ In Progress |
| [Goal 3] | [Target metric] | [Result] | ✅ Exceeded |

**Overall Goal Achievement:** [X]% of goals met or exceeded

---

## Competencies & Skills

### Technical Skills

| Skill | Level | Progress |
|-------|-------|----------|
| [Skill 1] | Expert/Advanced/Proficient/Developing | ⬆️ Improved |
| [Skill 2] | Expert/Advanced/Proficient/Developing | ➡️ Stable |
| [Skill 3] | Expert/Advanced/Proficient/Developing | ⬆️ Improved |

**Comments:**
[Feedback on technical growth and areas of strength]

---

### Leadership & Collaboration

**Rating:** 5 | 4 | 3 | 2 | 1

**Strengths:**
- ✅ [Strength 1 with specific example]
- ✅ [Strength 2 with specific example]
- ✅ [Strength 3 with specific example]

**Areas for Development:**
- 💡 [Area 1 with constructive feedback]
- 💡 [Area 2 with actionable suggestion]

**360 Feedback Highlights:**
> "Quote from peer feedback"
> "Quote from cross-functional partner"

---

### Communication

**Rating:** 5 | 4 | 3 | 2 | 1

**Observations:**
- [Written communication quality]
- [Verbal communication effectiveness]
- [Presentation skills]
- [Active listening]

**Specific Examples:**
- [Example of excellent communication]
- [Instance where communication could improve]

---

### Problem Solving & Initiative

**Rating:** 5 | 4 | 3 | 2 | 1

**Examples:**
- **Proactive:** [Example of taking initiative]
- **Creative:** [Example of innovative solution]
- **Analytical:** [Example of strong problem-solving]

---

## Strengths & Accomplishments

### Major Wins This Period

1. **[Major Achievement 1]**
   - Impact: [Business value or team benefit]
   - Recognition: [Any awards, kudos received]

2. **[Major Achievement 2]**
   - Impact: [Measurable outcome]
   - Growth shown: [Skill development demonstrated]

3. **[Major Achievement 3]**
   - Impact: [How this benefited the organization]

### What You Do Exceptionally Well

- [Strength 1] - You consistently [specific behavior]
- [Strength 2] - Your [quality] is a model for the team
- [Strength 3] - I appreciate how you [specific action]

---

## Areas for Development

### Growth Opportunities

**Priority 1: [Skill/Area]**
- **Current State:** [Where you are now]
- **Desired State:** [Where you should be]
- **Development Plan:** [Specific actions to improve]
- **Resources:** [Training, mentoring, projects]
- **Timeline:** [When to reassess]

**Priority 2: [Skill/Area]**
- **Current State:** [Description]
- **Desired State:** [Goal]
- **Development Plan:** [Action steps]

**Priority 3: [Skill/Area]**
- **Current State:** [Description]
- **Desired State:** [Goal]
- **Development Plan:** [Action steps]

---

## Goals for Next Period

### Performance Goals

1. **[Goal 1]**
   - **Metric:** [How we'll measure success]
   - **Target:** [Specific, measurable target]
   - **Timeline:** [Deadline]
   - **Support Needed:** [Resources or help required]

2. **[Goal 2]**
   - **Metric:** [Measurement]
   - **Target:** [Target]
   - **Timeline:** [Deadline]

3. **[Goal 3]**
   - **Metric:** [Measurement]
   - **Target:** [Target]
   - **Timeline:** [Deadline]

### Development Goals

- [ ] [Skill to develop] - [How you'll develop it]
- [ ] [Experience to gain] - [Project or opportunity]
- [ ] [Competency to improve] - [Specific actions]

---

## Career Development

### Short-Term (6-12 months)

**Employee Aspirations:**
[What the employee wants to achieve]

**Manager Support:**
- [How I'll help achieve these goals]
- [Opportunities I'll provide]
- [Stretch assignments to consider]

### Long-Term (2-3 years)

**Career Path Discussion:**
[Notes on career trajectory, next role, skills needed]

**Development Needed:**
- [Skill or experience gap 1]
- [Skill or experience gap 2]

---

## Manager Feedback & Support

### What I'll Do to Support You

1. [Specific action or resource]
2. [Opportunity or project]
3. [Training or mentoring]

### How Can I Be a Better Manager for You?

**Employee Feedback:**
[What the employee shared about my management]

**My Commitment:**
[How I'll address this feedback]

---

## Compensation & Recognition

**Current Salary:** $[Amount]
**Salary Adjustment:** [X]% increase to $[New Amount] (if applicable)
**Effective Date:** [Date]

**Bonus/Variable Compensation:**
- Target: [X]%
- Actual: [X]%
- Amount: $[Amount]

**Rationale:**
[Explanation of compensation decisions]

---

## Employee Comments

*Space for employee to add their thoughts, agreement, or disagreement*

[Employee's written comments]

---

## Signatures

**Employee Signature:** ___________________ **Date:** ___________

*Signature indicates review was discussed, not necessarily agreement*

**Manager Signature:** ___________________ **Date:** ___________

**HR Review:** ___________________ **Date:** ___________

---

## Next Review

**Date:** [Date]
**Check-in Schedule:** [Monthly/Quarterly] 1-on-1s to discuss progress

---

*This review is confidential and should be stored securely.*
`,

    'api-docs': ``,
    'readme': ``,
    'technical-spec': ``,

    'blog-post': `# [Compelling Blog Post Title]

## Overview

Brief description of the API and its purpose.

**Base URL:** \`https://api.example.com/v1\`

**Authentication:** Bearer Token

## Authentication

All API requests require authentication using a Bearer token:

\`\`\`bash
curl -H "Authorization: Bearer YOUR_TOKEN" \\
  https://api.example.com/v1/endpoint
\`\`\`

## Endpoints

### Get Resource

\`\`\`http
GET /resources/{id}
\`\`\`

**Description:** Retrieve a specific resource by ID.

**Parameters:**

| Name | Type | Required | Description |
|------|------|----------|-------------|
| id | string | Yes | Resource identifier |

**Response:**

\`\`\`json
{
  "id": "123",
  "name": "Resource Name",
  "status": "active",
  "created_at": "2025-12-31T00:00:00Z"
}
\`\`\`

**Status Codes:**
- \`200\` - Success
- \`404\` - Resource not found
- \`401\` - Unauthorized

---

### Create Resource

\`\`\`http
POST /resources
\`\`\`

**Description:** Create a new resource.

**Request Body:**

\`\`\`json
{
  "name": "Resource Name",
  "description": "Description",
  "options": {
    "key": "value"
  }
}
\`\`\`

**Response:**

\`\`\`json
{
  "id": "124",
  "name": "Resource Name",
  "status": "active"
}
\`\`\`

**Status Codes:**
- \`201\` - Created
- \`400\` - Bad Request
- \`401\` - Unauthorized

## Rate Limiting

- **Rate Limit:** 1000 requests per hour
- **Header:** \`X-RateLimit-Remaining\`

## Error Handling

Errors follow this format:

\`\`\`json
{
  "error": {
    "code": "RESOURCE_NOT_FOUND",
    "message": "The requested resource was not found",
    "details": {}
  }
}
\`\`\`
`,

    'readme': `# Project Name

> Brief, compelling description of your project in one sentence.

[![License](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)
[![Version](https://img.shields.io/badge/version-1.0.0-green.svg)](#)

## ✨ Features

- 🚀 **Feature 1** - Brief description
- 💡 **Feature 2** - Brief description
- 🔒 **Feature 3** - Brief description
- ⚡ **Feature 4** - Brief description

## 📋 Prerequisites

Before you begin, ensure you have:

- Node.js 18+ installed
- npm or yarn package manager
- [Other requirement]

## 🚀 Quick Start

### Installation

\`\`\`bash
# Clone the repository
git clone https://github.com/username/project-name.git

# Navigate to project directory
cd project-name

# Install dependencies
npm install

# Start development server
npm run dev
\`\`\`

### Configuration

Create a \`.env\` file in the root directory:

\`\`\`env
API_KEY=your_api_key
DATABASE_URL=your_database_url
\`\`\`

## 📖 Usage

### Basic Example

\`\`\`javascript
import { Feature } from 'project-name';

const example = new Feature({
  option1: 'value',
  option2: true
});

example.doSomething();
\`\`\`

### Advanced Example

\`\`\`javascript
// More complex usage example
\`\`\`

## 🛠️ Development

\`\`\`bash
# Run tests
npm test

# Build for production
npm run build

# Run linter
npm run lint
\`\`\`

## 📁 Project Structure

\`\`\`
project-name/
├── src/
│   ├── components/
│   ├── utils/
│   └── index.js
├── tests/
├── docs/
└── package.json
\`\`\`

## 🤝 Contributing

Contributions are welcome! Please read our [Contributing Guide](CONTRIBUTING.md) for details.

1. Fork the repository
2. Create your feature branch (\`git checkout -b feature/AmazingFeature\`)
3. Commit your changes (\`git commit -m 'Add AmazingFeature'\`)
4. Push to the branch (\`git push origin feature/AmazingFeature\`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 👥 Authors

- **Your Name** - *Initial work* - [@username](https://github.com/username)

## 🙏 Acknowledgments

- Acknowledgment 1
- Acknowledgment 2
`,

    'technical-spec': `# Technical Specification: [Feature Name]

**Author:** [Name]
**Date:** ${new Date().toLocaleDateString()}
**Status:** Draft | In Review | Approved

## 1. Overview

### 1.1 Purpose

Brief description of what this feature/system does and why it exists.

### 1.2 Goals

- Goal 1
- Goal 2
- Goal 3

### 1.3 Non-Goals

- What this spec explicitly does NOT cover

## 2. Background

Context and motivation for this work.

## 3. Requirements

### 3.1 Functional Requirements

| ID | Requirement | Priority |
|----|-------------|----------|
| FR-1 | Requirement description | High |
| FR-2 | Requirement description | Medium |

### 3.2 Non-Functional Requirements

- **Performance:** Response time < 200ms
- **Scalability:** Support 10,000 concurrent users
- **Security:** Encrypted data transmission
- **Reliability:** 99.9% uptime

## 4. System Architecture

### 4.1 High-Level Design

\`\`\`
[Client] <--> [API Gateway] <--> [Service Layer] <--> [Database]
\`\`\`

### 4.2 Components

#### Component 1: [Name]

**Responsibility:** What this component does

**Interface:**

\`\`\`typescript
interface ComponentInterface {
  method1(param: Type): ReturnType;
  method2(param: Type): ReturnType;
}
\`\`\`

## 5. Data Model

### 5.1 Database Schema

\`\`\`sql
CREATE TABLE resources (
  id UUID PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  created_at TIMESTAMP DEFAULT NOW()
);
\`\`\`

### 5.2 Data Flow

1. Step 1
2. Step 2
3. Step 3

## 6. API Design

### 6.1 Endpoints

\`\`\`
GET    /api/v1/resources
POST   /api/v1/resources
PUT    /api/v1/resources/:id
DELETE /api/v1/resources/:id
\`\`\`

## 7. Security Considerations

- Security measure 1
- Security measure 2
- Authentication/Authorization approach

## 8. Testing Strategy

### 8.1 Unit Tests
- Test coverage target: 80%

### 8.2 Integration Tests
- Critical user flows

### 8.3 Performance Tests
- Load testing scenarios

## 9. Deployment

### 9.1 Rollout Plan

1. **Phase 1:** Internal beta (Week 1)
2. **Phase 2:** Limited release (Week 2-3)
3. **Phase 3:** Full rollout (Week 4)

### 9.2 Rollback Plan

Steps to rollback if issues occur.

## 10. Monitoring & Observability

- Metrics to track
- Alerts to configure
- Logging strategy

## 11. Open Questions

- [ ] Question 1?
- [ ] Question 2?

## 12. Appendix

### Related Documents
- [Link to design doc]
- [Link to API spec]
`,

    'blog-post': `# [Compelling Blog Post Title]

> A captivating subtitle or summary that draws readers in.

**Author:** [Your Name]
**Date:** ${new Date().toLocaleDateString()}
**Reading Time:** [X] minutes

---

## Introduction

Start with a hook. Tell a story, ask a question, or present a surprising statistic that makes readers want to continue.

Present the problem or topic you'll be addressing.

## The Challenge

Describe the problem or situation in detail. Use examples to make it relatable.

### Why This Matters

- Reason 1: Explanation
- Reason 2: Explanation
- Reason 3: Explanation

## The Solution

### Approach 1: [Name]

Detailed explanation of the first approach.

\`\`\`javascript
// Code example if relevant
const example = () => {
  return 'solution';
};
\`\`\`

**Pros:**
- Pro 1
- Pro 2

**Cons:**
- Con 1
- Con 2

### Approach 2: [Name]

Detailed explanation of the second approach.

## Key Takeaways

1. **Takeaway 1:** Important insight
2. **Takeaway 2:** Important insight
3. **Takeaway 3:** Important insight

## Real-World Example

Share a case study or real-world application of these concepts.

## Best Practices

- ✅ **Do this:** Explanation
- ✅ **Do this:** Explanation
- ❌ **Avoid this:** Explanation
- ❌ **Avoid this:** Explanation

## Conclusion

Summarize the main points and provide a clear call-to-action.

### Next Steps

1. Action item 1
2. Action item 2
3. Action item 3

---

## Additional Resources

- [Resource 1](https://example.com)
- [Resource 2](https://example.com)
- [Resource 3](https://example.com)

---

*Have questions or feedback? Leave a comment below or reach out on [Twitter/LinkedIn].*
`,

    'release-notes': `# Release Notes - v[X.Y.Z]

**Release Date:** ${new Date().toLocaleDateString()}
**Release Type:** Major | Minor | Patch

---

## 🎉 Highlights

Brief overview of the most exciting features in this release.

- **Feature 1:** One-line description
- **Feature 2:** One-line description
- **Major Improvement:** One-line description

## ✨ New Features

### Feature Name 1

Detailed description of the new feature, how it works, and why users will love it.

**Example:**

\`\`\`javascript
// Code example showing the new feature
const newFeature = useNewFeature();
\`\`\`

### Feature Name 2

Another great new feature with details.

## 🚀 Improvements

- **Performance:** Improved page load time by 40%
- **UI/UX:** Redesigned navigation for better usability
- **Accessibility:** Enhanced keyboard navigation support
- **Developer Experience:** Simplified API configuration

## 🐛 Bug Fixes

- Fixed issue where [description] (#123)
- Resolved bug causing [description] (#124)
- Corrected behavior when [description] (#125)
- Addressed memory leak in [component] (#126)

## 🔧 Technical Changes

- Updated dependency X to v2.0.0
- Migrated from Library A to Library B
- Refactored component architecture
- Improved test coverage to 85%

## ⚠️ Breaking Changes

### Change 1: [Description]

**Before:**
\`\`\`javascript
oldAPI.method(param);
\`\`\`

**After:**
\`\`\`javascript
newAPI.method({ param: value });
\`\`\`

**Migration Guide:** [Link to detailed guide]

## 📦 Dependencies

**Updated:**
- package-a: 1.0.0 → 1.2.0
- package-b: 2.1.0 → 2.2.0

**Added:**
- new-package: 1.0.0

**Removed:**
- deprecated-package

## 🔐 Security

- Fixed security vulnerability in authentication flow (CVE-XXXX-XXXXX)
- Updated cryptographic library to address potential issue

## 📝 Documentation

- Added comprehensive guide for [Feature]
- Updated API reference documentation
- New tutorial: [Tutorial Name]

## 🙏 Credits

Thanks to all contributors who made this release possible:

- @contributor1 - Feature implementation
- @contributor2 - Bug fixes
- @contributor3 - Documentation

## 📅 What's Next

### Coming in v[X.Y.Z]

- Planned feature 1
- Planned feature 2
- Planned improvement 1

## 🔗 Links

- [Full Changelog](https://github.com/org/repo/blob/main/CHANGELOG.md)
- [Migration Guide](https://docs.example.com/migration)
- [Documentation](https://docs.example.com)
- [Download](https://github.com/org/repo/releases/tag/vX.Y.Z)

---

**Need Help?** [Support](https://support.example.com) | [Community](https://community.example.com) | [Discord](https://discord.gg/example)
`,

    'qbr': `# Quarterly Business Review (QBR) - Q[X] ${new Date().getFullYear()}

**Quarter:** Q[X] ${new Date().getFullYear()}
**Date:** ${new Date().toLocaleDateString()}
**Presented by:** [Your Name/Team]
**Audience:** [Leadership/Board/Team]

**Overall Performance:** 🟢 Exceeding | 🟡 On Track | 🔴 Below Target

## 🎯 Goals & Performance

| Objective | Target | Actual | Status | Variance |
|-----------|--------|--------|--------|----------|
| Revenue | $[Target] | $[Actual] | 🟢/🟡/🔴 | +/-[X]% |
| New Customers | [Target] | [Actual] | 🟢/🟡/🔴 | +/-[X]% |
| Customer Satisfaction | [Target]% | [Actual]% | 🟢/🟡/🔴 | +/-[X] pts |

**Overall Goal Achievement:** [X]% of targets met or exceeded

## 💰 Financial Performance

**Revenue:** $[Actual] (Target: $[Amount], Variance: +/-[X]%)
**Gross Margin:** [X]% (Target: [X]%)
**EBITDA:** $[Amount]

## 📈 Key Metrics

| Metric | Q[X-1] | Q[X] | QoQ Change | YoY Change |
|--------|--------|------|------------|------------|
| ARR/MRR | $[Amount] | $[Amount] | +[X]% | +[X]% |
| Customer Count | [Number] | [Number] | +[X]% | +[X]% |
| NPS Score | [Score] | [Score] | +[X] pts | +[X] pts |

## 🎉 Major Wins

1. **[Achievement 1]** - Impact: [Business value]
2. **[Achievement 2]** - Impact: [Metric improvement]
3. **[Achievement 3]** - Impact: [Strategic value]

## 🚧 Challenges

1. **[Challenge 1]**
   - Impact: [Effect on business]
   - Mitigation Plan: [Actions]
   - Owner: @Name

## 🗺️ Q[X+1] Priorities

1. **[Initiative 1]** - Target: [Metric], Investment: $[Amount]
2. **[Initiative 2]** - Target: [Metric], Investment: $[Amount]
3. **[Initiative 3]** - Target: [Metric], Investment: $[Amount]

**Next QBR:** [Date]
`,

    'roadmap': `# Product Roadmap - [Product Name]

**Last Updated:** ${new Date().toLocaleDateString()}
**Product Vision:** [One-line product vision]
**North Star Metric:** [Primary success metric]

## Q1: [Theme]

### 🚀 [Feature Name 1] - COMMITTED

**Problem:** [User pain point]
**Solution:** [High-level solution]
**Value:** [Business/user impact]
**Effort:** S/M/L/XL
**Status:** 🟢 On Track | 🟡 At Risk | 🔴 Delayed
**Launch:** [Date]

**Success Metrics:**
- [Metric 1]: Increase by [X]%
- [Metric 2]: Achieve [target]

### 🎯 [Feature Name 2] - COMMITTED

**Problem:** [What we're solving]
**Solution:** [Approach]
**Value:** [Impact]
**Effort:** S/M/L/XL
**Launch:** [Date]

## Q2: [Theme]

### 🔮 [Feature Name] - PLANNED

**Problem:** [Problem statement]
**Expected Value:** [Anticipated impact]
**Effort Estimate:** S/M/L/XL
**Tentative Launch:** [Month]

## Priority Matrix

| Feature | Impact | Effort | Priority | Quarter |
|---------|--------|--------|----------|---------|
| [Feature A] | High | Medium | P0 | Q1 |
| [Feature B] | High | Low | P0 | Q1 |
| [Feature C] | Medium | Medium | P1 | Q2 |

## Success Metrics

| Metric | Current | Q1 Target | Q2 Target | Q4 Target |
|--------|---------|-----------|-----------|-----------|
| Active Users | [Number] | [Target] | [Target] | [Target] |
| Engagement | [%] | [Target] | [Target] | [Target] |
| NPS | [Score] | [Target] | [Target] | [Target] |

**Next Review:** [Date]
`,

'job-description': `# Job Description: [Job Title]

**Department:** [Department Name]
**Reports To:** [Manager Title]
**Location:** [City/Remote/Hybrid]
**Job Type:** Full-time | Part-time | Contract
**Date Posted:** ${new Date().toLocaleDateString()}

---

## About [Company Name]

[2-3 sentences about the company, mission, and culture]

---

## Role Overview

[2-3 paragraphs describing the role, its importance, and what success looks like]

**Impact You'll Make:**
- [Impact area 1]
- [Impact area 2]
- [Impact area 3]

---

## Responsibilities

### Core Responsibilities

- **[Responsibility Area 1]**
  - [Specific task or duty]
  - [Specific task or duty]
  - [Specific task or duty]

- **[Responsibility Area 2]**
  - [Specific task or duty]
  - [Specific task or duty]

- **[Responsibility Area 3]**
  - [Specific task or duty]
  - [Specific task or duty]

### Day-to-Day Activities

- [Daily/regular activity 1]
- [Daily/regular activity 2]
- [Daily/regular activity 3]

---

## Requirements

### Required Qualifications

- [ ] [X]+ years of experience in [field/role]
- [ ] Proven track record of [specific achievement]
- [ ] Expertise in [skill/technology]
- [ ] Strong [specific competency]
- [ ] [Educational requirement]

### Technical Skills

- [Skill 1] - [Proficiency level]
- [Skill 2] - [Proficiency level]
- [Skill 3] - [Proficiency level]

### Nice to Have

- Experience with [technology/domain]
- Background in [industry/field]
- [Certification or additional qualification]

---

## What We're Looking For

### Mindset & Approach

- **[Value 1]:** [What this means in practice]
- **[Value 2]:** [Behavioral example]
- **[Value 3]:** [How this shows up]

### You'll Thrive If You

- ✅ [Characteristic 1]
- ✅ [Characteristic 2]
- ✅ [Characteristic 3]
- ✅ [Characteristic 4]

---

## Compensation & Benefits

**Salary Range:** $[Min] - $[Max] per year
*Actual compensation within the range will be dependent upon experience, skills, and qualifications*

### Benefits Package

- 💰 Competitive salary and equity
- 🏥 Comprehensive health, dental, and vision insurance
- 🏖️ [X] days PTO + [X] paid holidays
- 📚 Professional development budget
- 💻 Home office stipend
- 🎯 [Company-specific benefits]

---

## Work Environment

**Location:** [Office/Remote/Hybrid details]
**Team Size:** [Number] people
**Collaboration:** [Tools and practices used]

---

## How to Apply

**To apply, please submit:**
1. Resume/CV
2. Cover letter explaining your interest and fit
3. [Portfolio/Work samples] (if applicable)
4. [Additional requirement]

**Apply at:** [Email or application link]

**Application Deadline:** [Date]

---

## Our Hiring Process

1. **Application Review** (1 week)
2. **Phone Screen** (30 minutes)
3. **Technical/Skills Assessment** ([Duration])
4. **Team Interview** ([Duration])
5. **Final Interview** with [Role] ([Duration])
6. **Reference Checks**
7. **Offer**

*Typical timeline: [X] weeks from application to offer*

---

## Equal Opportunity

[Company Name] is an equal opportunity employer. We celebrate diversity and are committed to creating an inclusive environment for all employees.

**Questions?** Contact us at [hiring@company.com]
`,

'onboarding': `# Employee Onboarding Plan - [Employee Name]

**Employee:** [Full Name]
**Position:** [Job Title]
**Department:** [Department]
**Start Date:** ${new Date().toLocaleDateString()}
**Manager:** [Manager Name]
**Onboarding Buddy:** [Buddy Name]

---

## Week 1: Welcome & Setup

### Day 1: First Day
- [ ] **9:00 AM** - Welcome meeting with manager
- [ ] Complete HR paperwork and I-9
- [ ] IT setup: laptop, accounts, software
- [ ] Office tour (if on-site)
- [ ] Team introduction lunch
- [ ] Review company handbook and policies

### Days 2-3: Company & Culture
- [ ] Company history and mission presentation
- [ ] Meet with HR for benefits overview
- [ ] Set up development tools and access
- [ ] Review org chart and key contacts
- [ ] Shadow team members
- [ ] Complete required training modules

### Days 4-5: Role & Responsibilities
- [ ] Deep dive on role expectations with manager
- [ ] Review current projects and priorities
- [ ] Meet key stakeholders
- [ ] Set up 30-60-90 day goals
- [ ] First small task or project

## Week 2-4: Learning & Integration

- [ ] Product/service training
- [ ] Process and workflow orientation
- [ ] Access to all necessary systems
- [ ] Weekly 1-on-1 with manager
- [ ] Participate in team meetings
- [ ] Complete first meaningful project
- [ ] Meet with cross-functional partners

## Month 2: Building Capability

- [ ] Take on independent responsibilities
- [ ] Lead first project or initiative
- [ ] Provide feedback on onboarding
- [ ] Mid-month check-in with manager
- [ ] Expand stakeholder network

## Month 3: Full Integration

- [ ] 90-day performance review
- [ ] Set goals for next quarter
- [ ] Onboarding feedback session
- [ ] Mentor/buddy graduation

---

## Key Contacts

| Name | Role | Purpose | Contact |
|------|------|---------|---------|
| [Name] | Manager | Direct report | [Email] |
| [Name] | HR Partner | Benefits, policies | [Email] |
| [Name] | IT Support | Technical issues | [Email] |
| [Name] | Onboarding Buddy | Questions, guidance | [Email] |

## 30-60-90 Day Goals

### 30 Days
- [ ] [Goal 1]
- [ ] [Goal 2]
- [ ] [Goal 3]

### 60 Days
- [ ] [Goal 1]
- [ ] [Goal 2]

### 90 Days
- [ ] [Goal 1]
- [ ] [Goal 2]

## Resources

- Company Wiki: [Link]
- Team Drive: [Link]
- Project Management: [Link]
- Communication: [Slack/Teams channels]

**Questions?** Ask your manager or buddy anytime!
`,

'interview': `# Interview Guide - [Position]

**Candidate:** [Name]
**Position:** [Job Title]
**Interviewer:** [Your Name]
**Date:** ${new Date().toLocaleDateString()}
**Interview Type:** Phone Screen | Technical | Behavioral | Final

---

## Interview Structure (60 minutes)

- **0-5 min:** Welcome & Intro
- **5-10 min:** Candidate Background
- **10-40 min:** Core Questions
- **40-55 min:** Candidate Questions
- **55-60 min:** Next Steps

---

## 👋 Opening (5 min)

"Hi [Name], thanks for taking the time to speak with me today. I'm [Your Name], [Your Role]. Today we'll spend about an hour discussing your background and the role. I'll ask you some questions, and then you'll have time to ask me anything. Sound good?"

**Icebreaker:** [Casual question to build rapport]

---

## 📋 Background Review (5 min)

- Walk me through your career journey
- What attracted you to this opportunity?
- What are you looking for in your next role?

---

## 💼 Core Interview Questions

### Technical Competency

**Question 1:** [Technical question related to role]
- **What to listen for:** [Key criteria]
- **Follow-up:** [Clarifying question]
- **Rating:** 1-5 ⭐

**Question 2:** [Problem-solving scenario]
- **What to listen for:** [Thought process, approach]
- **Follow-up:** [Probe deeper]
- **Rating:** 1-5 ⭐

**Question 3:** [Skills assessment]
- **What to listen for:** [Specific expertise]
- **Rating:** 1-5 ⭐

### Behavioral Questions

**Question 4:** Tell me about a time when [situation relevant to role]
- **What to listen for:** STAR format (Situation, Task, Action, Result)
- **Follow-up:** What would you do differently?
- **Rating:** 1-5 ⭐

**Question 5:** Describe a challenging [relevant scenario]
- **What to listen for:** [Problem-solving, resilience]
- **Rating:** 1-5 ⭐

**Question 6:** Give an example of when you [specific competency]
- **What to listen for:** [Collaboration, leadership, etc.]
- **Rating:** 1-5 ⭐

### Culture Fit

**Question 7:** How do you handle [situation common in our culture]?
- **What to listen for:** [Values alignment]
- **Rating:** 1-5 ⭐

**Question 8:** What type of work environment do you thrive in?
- **What to listen for:** [Match with team dynamics]
- **Rating:** 1-5 ⭐

---

## ❓ Candidate's Questions (15 min)

Listen for:
- Quality and depth of questions
- Interest in role vs. just any job
- Cultural awareness

**Their questions:**
1. [Note question asked]
2. [Note question asked]
3. [Note question asked]

---

## 🎯 Assessment

### Overall Impression

**Rating:** 1-5 ⭐

### Strengths
- [Strength 1]
- [Strength 2]
- [Strength 3]

### Concerns/Gaps
- [Concern 1]
- [Concern 2]

### Key Observations
- [Observation 1]
- [Observation 2]

---

## Decision

- [ ] **Strong Yes** - Excellent candidate, move forward immediately
- [ ] **Yes** - Good candidate, continue process
- [ ] **Maybe** - Has potential, needs another conversation
- [ ] **No** - Not the right fit

**Recommendation:**
[Your recommendation and reasoning]

**Next Steps:**
[What should happen next]

---

## Closing Script

"Thank you so much for your time today, [Name]. We'll be in touch within [timeframe] about next steps. Do you have any final questions for me?"

**Follow-up:** [Send thank you/next steps email]
`,

'incident': `# Incident Report - [Incident ID]

**Incident ID:** INC-${Date.now().toString().slice(-6)}
**Date/Time:** ${new Date().toLocaleDateString()} ${new Date().toLocaleTimeString()}
**Reporter:** [Your Name]
**Severity:** 🔴 Critical | 🟠 High | 🟡 Medium | 🟢 Low
**Status:** 🔴 Active | 🟡 Investigating | 🟢 Resolved | ⚫ Closed

---

## Summary

**One-line description:** [Brief summary of the incident]

**Impact:** [Who/what is affected]

**Current Status:** [What's happening now]

---

## Details

### What Happened?

**Time Detected:** [When was this first noticed]
**Reported By:** [Who reported it]
**Affected Systems:** [List of systems/services impacted]

**Description:**
[Detailed description of what occurred]

### Impact Assessment

**User Impact:**
- Number of users affected: [Number or %]
- Functionality impacted: [What users can't do]
- Business impact: [Revenue, SLA, reputation]

**System Impact:**
- Systems down: [List]
- Systems degraded: [List]
- Data integrity: OK | At Risk | Compromised

---

## Timeline

| Time | Event | Action Taken |
|------|-------|--------------|
| [HH:MM] | [What happened] | [What was done] |
| [HH:MM] | [Event] | [Action] |
| [HH:MM] | [Event] | [Action] |

---

## Investigation

### Root Cause

**Preliminary Cause:** [Initial assessment]

**Contributing Factors:**
1. [Factor 1]
2. [Factor 2]

**Evidence:**
- [Log file excerpt or error message]
- [Monitoring data]
- [Other evidence]

### Diagnosis Steps

1. [Step taken]
   - Result: [Finding]
2. [Step taken]
   - Result: [Finding]

---

## Resolution

### Actions Taken

1. **[Action 1]**
   - Time: [When]
   - Result: [Outcome]
   - Performed by: @Name

2. **[Action 2]**
   - Time: [When]
   - Result: [Outcome]
   - Performed by: @Name

### Resolution Time

- **Detected:** [Time]
- **Response Started:** [Time]
- **Resolved:** [Time]
- **Total Duration:** [X hours/minutes]

---

## Prevention

### Immediate Actions

- [ ] [Action to prevent recurrence] - Owner: @Name - Due: [Date]
- [ ] [Monitoring improvement] - Owner: @Name - Due: [Date]

### Long-term Improvements

- [ ] [System enhancement] - Owner: @Name - Due: [Date]
- [ ] [Process change] - Owner: @Name - Due: [Date]
- [ ] [Documentation update] - Owner: @Name - Due: [Date]

---

## Communication

### Stakeholders Notified

- [ ] [Stakeholder/Team 1] - Method: [Email/Slack]
- [ ] [Stakeholder/Team 2] - Method: [Call]
- [ ] Customers - via [Status page/Email]

### Status Updates Sent

| Time | Audience | Message |
|------|----------|---------|
| [HH:MM] | [Who] | [Brief summary] |

---

## Lessons Learned

### What Went Well
- [Positive 1]
- [Positive 2]

### What Could Improve
- [Improvement 1]
- [Improvement 2]

### Action Items
- [ ] [Follow-up item] - Owner: @Name
- [ ] [Post-mortem meeting] - Date: [Date]

---

**Report Completed By:** [Your Name]
**Date:** ${new Date().toLocaleDateString()}
**Next Review:** [Date for follow-up]
`,

'risk-assessment': `# Risk Assessment - [Project/Initiative Name]

**Project:** [Project Name]
**Assessment Date:** ${new Date().toLocaleDateString()}
**Assessed By:** [Your Name]
**Period Covered:** [Timeframe]
**Next Review:** [Date]

---

## Risk Matrix

**Risk Levels:** Critical (🔴) | High (🟠) | Medium (🟡) | Low (🟢)

| ID | Risk | Likelihood | Impact | Priority | Owner |
|----|------|------------|--------|----------|-------|
| R1 | [Risk description] | High | High | 🔴 | @Name |
| R2 | [Risk description] | Medium | High | 🟠 | @Name |
| R3 | [Risk description] | Low | Medium | 🟡 | @Name |

---

## Identified Risks

### 🔴 RISK 1: [Critical Risk Name]

**Description:** [Detailed description of the risk]

**Likelihood:** High | Medium | Low
**Impact:** High | Medium | Low
**Priority:** Critical

**Triggers/Indicators:**
- [Warning sign 1]
- [Warning sign 2]

**Potential Consequences:**
- [Impact on schedule]
- [Impact on budget]
- [Impact on quality]
- [Impact on stakeholders]

**Mitigation Strategy:**
- **Prevent:** [Actions to reduce likelihood]
- **Reduce:** [Actions to minimize impact]
- **Transfer:** [Insurance, outsourcing, etc.]
- **Accept:** [If choosing to accept the risk]

**Contingency Plan:**
If this risk occurs:
1. [Immediate action]
2. [Follow-up action]
3. [Recovery steps]

**Owner:** @Name
**Status:** Active | Monitoring | Closed

---

### 🟠 RISK 2: [High Risk Name]

**Description:** [Detailed description]

**Likelihood:** Medium
**Impact:** High
**Priority:** High

**Mitigation Strategy:**
[Mitigation actions]

**Owner:** @Name

---

### 🟡 RISK 3: [Medium Risk Name]

**Description:** [Detailed description]

**Likelihood:** Low
**Impact:** Medium
**Priority:** Medium

**Mitigation Strategy:**
[Mitigation actions]

**Owner:** @Name

---

## Risk Categories

### Technical Risks
- [Technical risk 1]
- [Technical risk 2]

### Business Risks
- [Business risk 1]
- [Business risk 2]

### External Risks
- [Market conditions, regulations, etc.]

### Resource Risks
- [Staffing, budget, equipment]

---

## Risk Monitoring

**Review Frequency:** Weekly | Bi-weekly | Monthly

**Key Metrics:**
- [Metric 1]: [Current value]
- [Metric 2]: [Current value]

**Early Warning Indicators:**
- [ ] [Indicator 1]
- [ ] [Indicator 2]

---

## Action Plan

| Action | Owner | Due Date | Status |
|--------|-------|----------|--------|
| [Mitigation action 1] | @Name | [Date] | ⏳ In Progress |
| [Mitigation action 2] | @Name | [Date] | 📝 Planned |

---

**Next Review:** [Date]
**Escalation Contact:** [Name/Role]
`,

'change-request': `# Change Request - [CR Number]

**CR ID:** CR-${Date.now().toString().slice(-6)}
**Date Submitted:** ${new Date().toLocaleDateString()}
**Submitted By:** [Your Name]
**Department:** [Department]
**Priority:** 🔴 Urgent | 🟠 High | 🟡 Normal | 🟢 Low

---

## Change Summary

**Title:** [One-line description of the change]

**Type:** Enhancement | Bug Fix | New Feature | Configuration | Infrastructure

**Status:** 🟡 Pending | 🔵 Approved | 🟢 Implemented | 🔴 Rejected

---

## Current State

**What exists today:**
[Description of current system/process/configuration]

**Problem/Limitation:**
[What problem does this solve or what limitation does it address]

**Business Impact:**
[How is this affecting business operations]

---

## Proposed Change

**What will change:**
[Detailed description of the proposed modification]

**Implementation Approach:**
1. [Step 1]
2. [Step 2]
3. [Step 3]

**Technical Details:**
- Systems affected: [List]
- Configuration changes: [Details]
- Code changes: [Summary]

---

## Impact Analysis

### Systems Affected

| System | Impact Level | Downtime Required | Rollback Plan |
|--------|--------------|-------------------|---------------|
| [System 1] | High | 2 hours | [Rollback approach] |
| [System 2] | Low | None | [Rollback approach] |

### Stakeholders Affected

- **Users:** [Number/description of affected users]
- **Teams:** [Teams that need to be notified]
- **Customers:** [Customer impact, if any]

### Risk Assessment

**Risks:**
- [Risk 1]: Likelihood: [L/M/H], Impact: [L/M/H]
- [Risk 2]: Likelihood: [L/M/H], Impact: [L/M/H]

**Mitigation:**
- [Mitigation for risk 1]
- [Mitigation for risk 2]

---

## Business Justification

**Benefits:**
1. [Benefit 1 - quantify if possible]
2. [Benefit 2]
3. [Benefit 3]

**Cost/Effort:**
- Development time: [Hours/days]
- Testing time: [Hours/days]
- Deployment time: [Hours]
- Total estimated cost: $[Amount]

**ROI:**
[Return on investment or value delivered]

---

## Implementation Plan

### Timeline

| Phase | Activity | Duration | Owner | Date |
|-------|----------|----------|-------|------|
| 1 | Design/Planning | [X days] | @Name | [Date] |
| 2 | Development | [X days] | @Name | [Date] |
| 3 | Testing | [X days] | @Name | [Date] |
| 4 | Deployment | [X hours] | @Name | [Date] |

**Proposed Implementation Date:** [Date and time]

**Maintenance Window:** [If required]

### Prerequisites

- [ ] [Prerequisite 1]
- [ ] [Prerequisite 2]
- [ ] Approvals obtained
- [ ] Resources allocated

### Testing Plan

- [ ] Unit testing
- [ ] Integration testing
- [ ] UAT (User Acceptance Testing)
- [ ] Performance testing
- [ ] Security review

---

## Rollback Plan

**If implementation fails:**

1. [Rollback step 1]
2. [Rollback step 2]
3. [Verification step]

**Time to rollback:** [Estimated time]

---

## Communication Plan

**Before Change:**
- [ ] Notify stakeholders - [Date]
- [ ] Update documentation - [Date]
- [ ] Training (if needed) - [Date]

**After Change:**
- [ ] Confirmation email
- [ ] Updated documentation
- [ ] Post-implementation review

---

## Approvals

| Role | Name | Decision | Date | Signature |
|------|------|----------|------|-----------|
| Requestor | [Name] | Submitted | ${new Date().toLocaleDateString()} | |
| Manager | [Name] | [ ] Approve / [ ] Reject | | |
| Technical Lead | [Name] | [ ] Approve / [ ] Reject | | |
| CAB | [Name] | [ ] Approve / [ ] Reject | | |

**Comments:**
[Approval comments or conditions]

---

## Post-Implementation

**Actual Implementation Date:** [Date]

**Success Criteria:**
- [ ] [Criterion 1]
- [ ] [Criterion 2]
- [ ] No critical issues reported

**Validation:**
[How to verify the change was successful]

**Lessons Learned:**
[To be completed after implementation]
`,

'sop': `# Standard Operating Procedure (SOP)

**Title:** [Procedure Name]
**SOP ID:** SOP-[Number]
**Version:** 1.0
**Effective Date:** ${new Date().toLocaleDateString()}
**Last Reviewed:** ${new Date().toLocaleDateString()}
**Next Review:** [Date]
**Owner:** [Name/Role]
**Approved By:** [Name/Role]

---

## Purpose

**Why this procedure exists:**
[Explanation of why this SOP is necessary and what it accomplishes]

**Scope:**
[What is covered by this procedure and what is not]

---

## Roles & Responsibilities

| Role | Responsibility |
|------|----------------|
| [Role 1] | [What they do in this process] |
| [Role 2] | [What they do in this process] |
| [Role 3] | [What they do in this process] |

---

## Prerequisites

**Before starting, ensure:**
- [ ] [Prerequisite 1]
- [ ] [Prerequisite 2]
- [ ] [Access/permissions obtained]
- [ ] [Tools/resources available]

**Required Tools/Systems:**
- [Tool 1]: [Purpose]
- [Tool 2]: [Purpose]

---

## Procedure

### Step 1: [First Major Step]

**Who:** [Role responsible]
**When:** [Trigger or timing]

**Instructions:**
1. [Detailed sub-step]
   - Important: [Key point or warning]
   - Tip: [Helpful information]

2. [Next sub-step]
   - [Additional detail]

3. [Next sub-step]

**Expected Outcome:** [What should result from this step]

**Quality Check:** [How to verify this step was completed correctly]

---

### Step 2: [Second Major Step]

**Who:** [Role responsible]
**When:** [Trigger or timing]

**Instructions:**
1. [Detailed sub-step]
2. [Next sub-step]
3. [Next sub-step]

**Expected Outcome:** [What should result]

---

### Step 3: [Third Major Step]

**Who:** [Role responsible]

**Instructions:**
1. [Detailed sub-step]
2. [Next sub-step]

**⚠️ WARNING:** [Critical warning or safety information]

**Expected Outcome:** [What should result]

---

## Troubleshooting

### Common Issues

**Issue 1: [Problem description]**
- **Symptoms:** [How to recognize this issue]
- **Cause:** [Why this happens]
- **Solution:** [How to fix it]

**Issue 2: [Problem description]**
- **Symptoms:** [How to recognize]
- **Cause:** [Why this happens]
- **Solution:** [How to fix]

### Escalation

**If problems persist:**
1. Document the issue and steps attempted
2. Contact: [Name/Team] - [Contact info]
3. Escalate to: [Manager/Team] if not resolved within [timeframe]

---

## Quality Standards

**Acceptance Criteria:**
- [ ] [Quality standard 1]
- [ ] [Quality standard 2]
- [ ] [Quality standard 3]

**Performance Metrics:**
- [Metric 1]: Target: [Value]
- [Metric 2]: Target: [Value]

---

## Documentation & Records

**Required Documentation:**
- [Document 1]: Stored in [Location]
- [Document 2]: Stored in [Location]

**Retention Period:** [How long to keep records]

---

## Compliance & Safety

**Regulatory Requirements:**
[Any regulations this procedure must comply with]

**Safety Considerations:**
- [Safety point 1]
- [Safety point 2]

**Data Protection:**
[Any sensitive data handling requirements]

---

## References

**Related Documents:**
- [Related SOP 1]
- [Policy document]
- [Training material]

**External Standards:**
- [Industry standard or regulation]

---

## Revision History

| Version | Date | Author | Changes |
|---------|------|--------|---------|
| 1.0 | ${new Date().toLocaleDateString()} | [Name] | Initial creation |

---

## Training & Acknowledgment

**Training Required:** Yes | No

**I acknowledge that I have read and understood this SOP:**

| Name | Role | Date | Signature |
|------|------|------|-----------|
| | | | |

---

**Questions?** Contact: [SOP Owner Name] - [Email]
`,

'campaign': `# Marketing Campaign Plan - [Campaign Name]

**Campaign:** [Campaign Name]
**Date Created:** ${new Date().toLocaleDateString()}
**Campaign Manager:** [Your Name]
**Duration:** [Start Date] - [End Date]
**Budget:** $[Amount]

---

## Executive Summary

**Campaign Overview:**
[2-3 sentence summary of what this campaign is about]

**Primary Goal:** [Main objective]
**Success Metric:** [How we measure success]

---

## Objectives & Goals

### Business Objectives
1. [Objective 1]: [Specific, measurable outcome]
2. [Objective 2]: [Specific, measurable outcome]

### Campaign Goals (SMART)

| Goal | Target | Measurement | Deadline |
|------|--------|-------------|----------|
| Increase [metric] | +[X]% | [Analytics tool] | [Date] |
| Generate [leads/sales] | [Number] | [CRM/tool] | [Date] |
| Improve [awareness/engagement] | [Target] | [Social metrics] | [Date] |

---

## Target Audience

### Primary Audience
- **Demographics:** [Age, location, income, etc.]
- **Job Titles/Industries:** [Professional details]
- **Pain Points:** [Problems they face]
- **Behaviors:** [How they consume content]

### Secondary Audience
- [Description of secondary audience]

### Buyer Personas

**Persona 1: [Name]**
- Role: [Job title]
- Goals: [What they want to achieve]
- Challenges: [Their problems]
- Message: [How we address them]

---

## Campaign Strategy

### Value Proposition
[Clear statement of value we provide to target audience]

### Key Messages
1. **Primary Message:** [Main communication point]
2. **Supporting Message 1:** [Secondary point]
3. **Supporting Message 2:** [Secondary point]

### Positioning
[How we differentiate from competitors]

---

## Channels & Tactics

### Channel Mix

| Channel | Budget | Objective | KPIs |
|---------|--------|-----------|------|
| Email Marketing | $[Amount] | [Goal] | Open rate, CTR, Conversions |
| Social Media | $[Amount] | [Goal] | Engagement, Reach, Shares |
| Paid Search | $[Amount] | [Goal] | CPC, CTR, Conversions |
| Content Marketing | $[Amount] | [Goal] | Traffic, Downloads, Leads |
| Events/Webinars | $[Amount] | [Goal] | Registrations, Attendance |

### Detailed Tactics

**Email Marketing:**
- [ ] Email 1: [Subject line] - Send: [Date]
- [ ] Email 2: [Subject line] - Send: [Date]
- [ ] Email 3: [Subject line] - Send: [Date]
- List: [Segment name], Size: [Number]

**Social Media:**
- Platforms: LinkedIn, Twitter, Facebook
- Frequency: [X posts per week]
- Content types: [Videos, infographics, articles]
- Hashtags: [#tag1, #tag2, #tag3]

**Content:**
- [ ] Blog post: [Topic] - Due: [Date]
- [ ] eBook/Whitepaper: [Title] - Due: [Date]
- [ ] Video: [Topic] - Due: [Date]
- [ ] Infographic: [Topic] - Due: [Date]

**Paid Advertising:**
- Google Ads: [Budget], [Keywords]
- LinkedIn Ads: [Budget], [Targeting]
- Facebook Ads: [Budget], [Audience]

---

## Creative Assets

### Required Assets

| Asset | Type | Owner | Status | Due Date |
|-------|------|-------|--------|----------|
| Landing page | Web | @Name | 🟡 In Progress | [Date] |
| Email template | Email | @Name | 📝 Planned | [Date] |
| Social graphics | Design | @Name | ✅ Complete | [Date] |
| Video ad | Video | @Name | 📝 Planned | [Date] |

### Brand Guidelines
- Colors: [Primary, Secondary]
- Fonts: [Fonts to use]
- Tone: [Professional, Casual, etc.]
- Logo usage: [Guidelines]

---

## Timeline

### Campaign Phases

**Phase 1: Pre-Launch** ([Date] - [Date])
- [ ] Finalize creative assets
- [ ] Set up tracking and analytics
- [ ] Brief sales team
- [ ] Build audience lists

**Phase 2: Launch** ([Date])
- [ ] Activate all channels
- [ ] Send launch email
- [ ] Publish content
- [ ] Start ads

**Phase 3: Active Campaign** ([Date] - [Date])
- [ ] Monitor performance daily
- [ ] Optimize based on data
- [ ] Engage with audience
- [ ] Weekly status updates

**Phase 4: Wind-Down** ([Date] - [Date])
- [ ] Final push communications
- [ ] Collect final data
- [ ] Thank participants

**Phase 5: Post-Campaign** ([Date])
- [ ] Compile results
- [ ] Share learnings
- [ ] ROI analysis

---

## Budget

| Category | Planned | Actual | Variance |
|----------|---------|--------|----------|
| Creative/Design | $[Amount] | | |
| Media Buy (Ads) | $[Amount] | | |
| Tools/Software | $[Amount] | | |
| Events/Sponsorship | $[Amount] | | |
| Content Production | $[Amount] | | |
| **Total** | **$[Total]** | | |

**Cost per Lead Target:** $[Amount]
**Cost per Acquisition Target:** $[Amount]

---

## Measurement & Reporting

### Key Performance Indicators (KPIs)

| KPI | Baseline | Target | Actual | Status |
|-----|----------|--------|--------|--------|
| Impressions | [Number] | [Number] | | |
| Click-through Rate | [%] | [%] | | |
| Leads Generated | [Number] | [Number] | | |
| Conversion Rate | [%] | [%] | | |
| Revenue | $[Amount] | $[Amount] | | |
| ROI | [X]x | [X]x | | |

### Reporting Schedule
- **Daily:** Quick metrics check
- **Weekly:** Team update with key metrics
- **End of campaign:** Full analysis report

### Analytics Tools
- Google Analytics: [UTM parameters]
- CRM: [Tracking method]
- Social Media: Native analytics + [Tool]

---

## Team & Responsibilities

| Name | Role | Responsibilities |
|------|------|------------------|
| [Name] | Campaign Manager | Overall coordination, reporting |
| [Name] | Content Creator | Blog posts, social content |
| [Name] | Designer | Graphics, email templates |
| [Name] | Paid Media | Ad management, optimization |
| [Name] | Sales Liaison | Lead follow-up, feedback |

---

## Risks & Mitigation

| Risk | Impact | Mitigation |
|------|--------|------------|
| [Risk 1] | High | [Mitigation strategy] |
| [Risk 2] | Medium | [Mitigation strategy] |

---

## Post-Campaign Analysis

**Campaign Results:** [To be completed]

**What Worked:**
- [Success 1]
- [Success 2]

**What Didn't Work:**
- [Challenge 1]
- [Challenge 2]

**Lessons Learned:**
- [Lesson 1]
- [Lesson 2]

**Recommendations for Next Campaign:**
- [Recommendation 1]
- [Recommendation 2]

---

**Campaign Manager:** [Your Name] - [Email]
**Last Updated:** ${new Date().toLocaleDateString()}
`,

'case-study': `# Customer Success Story - [Customer Name]

**Customer:** [Company Name]
**Industry:** [Industry]
**Company Size:** [Employees/Revenue]
**Date:** ${new Date().toLocaleDateString()}
**Author:** [Your Name]

---

## Executive Summary

**Challenge:** [One sentence about their problem]
**Solution:** [One sentence about how you helped]
**Results:** [Key metric or outcome]

---

## About [Customer Name]

[2-3 paragraphs about the customer company]

- **Founded:** [Year]
- **Location:** [Location]
- **Industry:** [Industry]
- **Size:** [Number of employees]
- **Website:** [URL]

**What they do:**
[Brief description of their business]

---

## The Challenge

### Business Situation

[Describe the customer's business situation before working with you]

### Pain Points

**Primary Challenge:**
[Main problem they were facing]

**Secondary Challenges:**
1. [Challenge 1]
2. [Challenge 2]
3. [Challenge 3]

### Impact on Business

- **Productivity:** [How it affected efficiency]
- **Revenue:** [Financial impact]
- **Customer Experience:** [Impact on their customers]
- **Team Morale:** [Impact on employees]

### Quote

> "[Quote from customer about their challenges before using your solution]"
> 
> **— [Name, Title]**

---

## The Solution

### Why They Chose Us

[Explain why they selected your product/service]

**Key Differentiators:**
- [Reason 1]
- [Reason 2]
- [Reason 3]

### Implementation

**Timeline:** [Duration of implementation]

**Process:**
1. **Discovery** ([Timeframe])
   - [What happened in this phase]

2. **Planning** ([Timeframe])
   - [What happened in this phase]

3. **Deployment** ([Timeframe])
   - [What happened in this phase]

4. **Training & Adoption** ([Timeframe])
   - [What happened in this phase]

**Team Involved:**
- From [Customer]: [Roles involved]
- From [Your Company]: [Roles involved]

### Features Used

| Feature | How They Use It | Benefit |
|---------|----------------|---------|
| [Feature 1] | [Usage description] | [Specific benefit] |
| [Feature 2] | [Usage description] | [Specific benefit] |
| [Feature 3] | [Usage description] | [Specific benefit] |

---

## The Results

### Measurable Outcomes

**Key Metrics:**

| Metric | Before | After | Improvement |
|--------|--------|-------|-------------|
| [Metric 1] | [Value] | [Value] | **+[%]** |
| [Metric 2] | [Value] | [Value] | **+[%]** |
| [Metric 3] | [Value] | [Value] | **+[%]** |
| [Metric 4] | $[Value] | $[Value] | **+$[Amount]** |

### Business Impact

**Efficiency Gains:**
- ⬆️ [X]% increase in [productivity metric]
- ⬇️ [X]% reduction in [time/cost metric]
- ✅ [Number] hours saved per [week/month]

**Financial Impact:**
- 💰 $[Amount] in cost savings annually
- 📈 [X]% revenue increase
- ⚡ ROI achieved in [timeframe]

**Customer Experience:**
- 😊 [X]% improvement in customer satisfaction
- ⏱️ [X]% faster [customer-facing process]
- 🎯 [X]% increase in NPS

### Quote

> "[Quote from customer about the results and impact]"
> 
> **— [Name, Title]**

---

## Customer Testimonial

### In Their Own Words

**Q: What was your biggest concern before implementing [Your Product]?**

"[Customer answer]"

**Q: How has [Your Product] changed the way your team works?**

"[Customer answer]"

**Q: What would you tell someone considering [Your Product]?**

"[Customer answer]"

**Q: What's next for [Customer Company] with [Your Product]?**

"[Customer answer]"

---

## Key Takeaways

### Success Factors

1. **[Factor 1]:** [Why this mattered]
2. **[Factor 2]:** [Why this mattered]
3. **[Factor 3]:** [Why this mattered]

### Lessons Learned

- [Learning 1]
- [Learning 2]

---

## Looking Forward

**Future Plans:**
[What the customer plans to do next with your product/service]

**Partnership:**
[How you'll continue to support their success]

---

## About [Your Company]

[Brief paragraph about your company and solution]

**Learn more:**
- Website: [URL]
- Contact: [Email/Phone]
- Schedule a demo: [Link]

---

## Media Assets

**Photos:**
- [Customer logo]
- [Product screenshot in use]
- [Team photo (if available)]

**Video:**
- [Link to video testimonial, if available]

---

**For more information:**
Contact: [Your Name] - [Email] - [Phone]

**Download this case study:** [PDF link]
`,

'competitive': `# Competitive Analysis - [Market/Product Category]

**Analysis Date:** ${new Date().toLocaleDateString()}
**Analyst:** [Your Name]
**Market:** [Market/Industry]
**Period:** [Timeframe covered]

---

## Executive Summary

**Market Overview:**
[Brief description of the competitive landscape]

**Key Findings:**
- [Finding 1]
- [Finding 2]
- [Finding 3]

**Recommendation:**
[Strategic recommendation based on analysis]

---

## Competitive Landscape

### Market Position Map

| Company | Market Share | Positioning | Trend |
|---------|--------------|-------------|-------|
| **Us** | [%] | [How we position] | ⬆️ Growing |
| [Competitor 1] | [%] | [Their positioning] | ➡️ Stable |
| [Competitor 2] | [%] | [Their positioning] | ⬇️ Declining |
| [Competitor 3] | [%] | [Their positioning] | ⬆️ Growing |

### Market Segments

- **Premium:** [Competitors in this segment]
- **Mid-Market:** [Competitors in this segment]
- **Budget/SMB:** [Competitors in this segment]

---

## Competitor Profiles

### 🏢 [Competitor 1 Name]

**Overview:**
- Founded: [Year]
- HQ: [Location]
- Employees: [Number]
- Funding: $[Amount] | [Status]
- Revenue (est.): $[Amount]

**Strengths:**
- ✅ [Strength 1]
- ✅ [Strength 2]
- ✅ [Strength 3]

**Weaknesses:**
- ❌ [Weakness 1]
- ❌ [Weakness 2]
- ❌ [Weakness 3]

**Products/Services:**
| Product | Target | Price | Features |
|---------|--------|-------|----------|
| [Product 1] | [Audience] | $[Price] | [Key features] |
| [Product 2] | [Audience] | $[Price] | [Key features] |

**Marketing Strategy:**
- **Channels:** [Primary marketing channels]
- **Messaging:** [Key messages they use]
- **Positioning:** [How they position themselves]

**Recent News:**
- [Recent development 1]
- [Recent development 2]

**Threat Level:** 🔴 High | 🟡 Medium | 🟢 Low

---

### 🏢 [Competitor 2 Name]

[Same structure as above]

---

### 🏢 [Competitor 3 Name]

[Same structure as above]

---

## Feature Comparison

| Feature/Capability | Us | Comp 1 | Comp 2 | Comp 3 |
|-------------------|-----|--------|--------|--------|
| [Feature 1] | ✅ Full | ✅ Full | ⚠️ Limited | ❌ No |
| [Feature 2] | ✅ Full | ⚠️ Limited | ✅ Full | ✅ Full |
| [Feature 3] | ✅ Full | ❌ No | ❌ No | ⚠️ Limited |
| [Feature 4] | ⚠️ Limited | ✅ Full | ✅ Full | ✅ Full |
| [Feature 5] | ✅ Full | ✅ Full | ⚠️ Limited | ✅ Full |

**Legend:**
- ✅ Full support/capability
- ⚠️ Limited or partial
- ❌ Not available

---

## Pricing Comparison

| Provider | Entry Price | Mid-Tier | Enterprise | Free Trial |
|----------|-------------|----------|------------|------------|
| **Us** | $[Price]/mo | $[Price]/mo | Custom | [Days] days |
| Competitor 1 | $[Price]/mo | $[Price]/mo | Custom | [Days] days |
| Competitor 2 | $[Price]/mo | $[Price]/mo | $[Price]/mo | [Days] days |
| Competitor 3 | $[Price]/mo | $[Price]/mo | Custom | No |

**Pricing Strategy Insights:**
- [Observation about pricing strategies]
- [Value proposition differences]

---

## SWOT Analysis

### Our Company

| Strengths | Weaknesses |
|-----------|------------|
| • [Strength 1]<br>• [Strength 2]<br>• [Strength 3] | • [Weakness 1]<br>• [Weakness 2]<br>• [Weakness 3] |

| Opportunities | Threats |
|---------------|---------|
| • [Opportunity 1]<br>• [Opportunity 2]<br>• [Opportunity 3] | • [Threat 1]<br>• [Threat 2]<br>• [Threat 3] |

---

## Market Trends

### Industry Trends
1. **[Trend 1]:** [Description and impact]
2. **[Trend 2]:** [Description and impact]
3. **[Trend 3]:** [Description and impact]

### Technology Trends
- [Tech trend affecting market]
- [Emerging technology impact]

### Customer Behavior Trends
- [How customer preferences are changing]
- [Buying pattern shifts]

---

## Win/Loss Analysis

### Why We Win

**Top Reasons:**
1. [Reason 1] - [X]% of wins
2. [Reason 2] - [X]% of wins
3. [Reason 3] - [X]% of wins

### Why We Lose

**Top Reasons:**
1. [Reason 1] - [X]% of losses
2. [Reason 2] - [X]% of losses
3. [Reason 3] - [X]% of losses

**Common Objections:**
- [Objection 1]: [How to address]
- [Objection 2]: [How to address]

---

## Competitive Intelligence

### [Competitor 1] - Recent Activity

**Product Updates:**
- [Recent feature launch]
- [Product change]

**Marketing Campaigns:**
- [Campaign observation]

**Hiring Trends:**
- [What their hiring tells us]

**News & PR:**
- [Recent announcement]

---

## Strategic Recommendations

### Immediate Actions (0-3 months)

1. **[Action 1]**
   - Why: [Reasoning]
   - Impact: [Expected outcome]
   - Owner: [Team/Person]

2. **[Action 2]**
   - Why: [Reasoning]
   - Impact: [Expected outcome]
   - Owner: [Team/Person]

### Short-term Actions (3-6 months)

- [Action 1]
- [Action 2]

### Long-term Strategy (6-12 months)

- [Strategic initiative 1]
- [Strategic initiative 2]

---

## Competitive Battlecards

### vs. [Competitor 1]

**When you hear:** "[Competitor's positioning statement]"

**You say:** "[Your counter-positioning]"

**Key Differentiators:**
- [Differentiator 1]
- [Differentiator 2]

**Proof Points:**
- [Customer example or metric]
- [Feature advantage]

---

## Monitoring Plan

**Update Frequency:** Monthly | Quarterly

**Information Sources:**
- Competitor websites
- Industry publications
- Customer feedback
- Sales team input
- Social media monitoring
- G2/Capterra reviews

**Next Review:** [Date]

---

**Analyst:** [Your Name] - [Email]
**Distribution:** [Who receives this analysis]
`,

'press-release': `# FOR IMMEDIATE RELEASE

**Contact:**
[Your Name]
[Title]
[Company Name]
[Phone]
[Email]

**Date:** ${new Date().toLocaleDateString()}

---

# [Headline: Concise, Attention-Grabbing Statement of News]

## [Subheading: Expand on Headline with Additional Context]

**[CITY, STATE]** — [Opening paragraph: Who, What, When, Where, Why. Lead with the most newsworthy information in 2-3 sentences.]

[Second paragraph: Provide additional context and details about the announcement. Explain why this matters and who it affects.]

[Third paragraph: Include a quote from a key executive or stakeholder.]

"[Quote that adds perspective, emotion, or human element to the announcement]," said [Full Name], [Title] at [Company Name]. "[Additional quote sentence providing context or vision.]"

[Fourth paragraph: Additional details, features, or implications of the news. Include relevant data, statistics, or specifics that support the announcement.]

[Fifth paragraph: Background information about the company, product, or service. Provide context that helps readers understand the significance.]

[Optional sixth paragraph: Include a second quote from a customer, partner, or another executive if relevant.]

"[Customer/partner quote providing third-party validation or perspective]," said [Full Name], [Title] at [Company/Organization].

[Closing paragraph: Call-to-action or information about availability, pricing, or how to learn more.]

**About [Company Name]**

[Boilerplate paragraph about your company: brief history, what you do, who you serve, key achievements, locations. Keep it to 3-5 sentences. This should be standardized across all press releases.]

For more information, visit [website] or follow us on [social media handles].

---

# [Alternative Template: Product Launch]

# [Company Name] Launches [Product Name], [Key Innovation/Benefit]

## [New Product/Service] Addresses [Market Need/Problem] for [Target Audience]

**[CITY, STATE]** — [Company Name], [brief company descriptor], today announced the launch of [Product Name], a [product category] designed to [primary benefit]. [Product Name] is now available [where/how to get it].

Built for [target audience], [Product Name] solves [specific problem] by [how it solves it]. Key features include [feature 1], [feature 2], and [feature 3], which together enable users to [main benefit].

"[Quote explaining why this product was created and what problem it solves]," said [Name], [Title] at [Company Name]. "[Quote about vision or impact]."

**Key Features:**
- **[Feature 1]:** [Brief description and benefit]
- **[Feature 2]:** [Brief description and benefit]
- **[Feature 3]:** [Brief description and benefit]

[Market context: Industry statistics, trends, or pain points that this product addresses]

Early customers have already seen significant results. "[Customer quote with specific outcome or benefit]," said [Customer Name], [Title] at [Customer Company].

**Availability and Pricing:**
[Product Name] is available [now/starting date] at [price/pricing model]. [Any special launch offers, free trials, etc.]. To learn more or get started, visit [URL].

**About [Company Name]**
[Standard company boilerplate]

---

# [Alternative Template: Partnership Announcement]

# [Company A] and [Company B] Partner to [Outcome/Benefit]

## Strategic Partnership Will [Key Benefit] for [Customers/Market]

**[CITY, STATE]** — [Company A] and [Company B] today announced a strategic partnership to [purpose of partnership]. The collaboration will [what it enables] for [target audience].

Through this partnership, [specific details of what each company brings]. [Company A] will [their contribution], while [Company B] will [their contribution].

"[Quote from Company A executive about why this partnership matters]," said [Name], [Title] at [Company A]. "[Vision for the partnership]."

"[Quote from Company B executive providing complementary perspective]," said [Name], [Title] at [Company B].

The partnership addresses [market need/trend] by [how the partnership solves it]. Customers will benefit from [specific benefits].

**About [Company A]**
[Company A boilerplate]

**About [Company B]**
[Company B boilerplate]

---

# [Alternative Template: Funding Announcement]

# [Company Name] Raises $[Amount] Series [X] to [Purpose]

## Funding Led by [Lead Investor] Will Accelerate [Growth Area]

**[CITY, STATE]** — [Company Name] today announced it has raised $[Amount] in Series [X] funding led by [Lead Investor], with participation from [Other Investors]. The funding will be used to [primary use of funds].

[Company Name], which [what the company does], has experienced [growth metric] growth in the past [timeframe]. The company now serves [customer count/description] and has [achievement or milestone].

"[Quote from CEO about what this funding enables and company vision]," said [Founder/CEO Name], CEO of [Company Name]. "[Quote about market opportunity or mission]."

The new funding will specifically support:
- [Use of funds 1]
- [Use of funds 2]
- [Use of funds 3]

"[Quote from lead investor about why they invested]," said [Investor Name], [Title] at [Investor Firm].

This brings [Company Name]'s total funding to $[Total Amount] to date. Previous investors include [list previous investors].

**About [Company Name]**
[Company boilerplate]

---

## Press Release Best Practices

**DO:**
- ✅ Lead with the most newsworthy information
- ✅ Use active voice and present tense
- ✅ Include relevant quotes that add value
- ✅ Provide concrete data and specifics
- ✅ Keep it to 400-600 words
- ✅ Proofread carefully

**DON'T:**
- ❌ Use excessive jargon or marketing speak
- ❌ Make unsubstantiated claims
- ❌ Include quotes that just restate facts
- ❌ Bury the lead
- ❌ Forget contact information

---

###

`,

'newsletter': `# [Company/Product] Newsletter - [Month Year]

**Issue #[Number]** | ${new Date().toLocaleDateString()}

---

## 📰 In This Issue

- [Headline 1](#section1)
- [Headline 2](#section2)
- [Headline 3](#section3)
- [Feature story](#feature)

---

## 👋 From the Editor

[Personal greeting from editor/CEO - 2-3 sentences about what's in this issue or what's happening at the company]

— [Name], [Title]

---

## 🌟 Featured Story {#feature}

### [Main Headline]

![Image](image-url)

[Opening paragraph with the main story. This could be a product launch, customer success story, company milestone, or industry insight. Make it compelling and relevant to your audience.]

[Second paragraph providing more details, context, or elaboration on the story.]

[Third paragraph with specific examples, data, or quotes.]

**Key Takeaways:**
- [Takeaway 1]
- [Takeaway 2]
- [Takeaway 3]

[**Read the full story →**](link-url)

---

## 📢 Product Updates {#section1}

### New Feature: [Feature Name]

[Brief description of the new feature and what problem it solves]

**What you can do:**
- [Capability 1]
- [Capability 2]
- [Capability 3]

[**Learn more →**](link)

### Improvements & Bug Fixes

- ✅ [Improvement 1]
- ✅ [Improvement 2]
- 🐛 [Bug fix 1]
- 🐛 [Bug fix 2]

[**See full release notes →**](link)

---

## 💡 Tips & Tricks {#section2}

### [Tip Headline]

![Screenshot or diagram](image-url)

[Description of the tip and why it's useful]

**How to do it:**
1. [Step 1]
2. [Step 2]
3. [Step 3]

**Pro Tip:** [Advanced tip or shortcut]

---

## 🎉 Customer Spotlight {#section3}

### How [Customer Name] Achieved [Result] with [Product]

![Customer logo or photo](image-url)

> "[Compelling quote from customer about their success]"
> 
> **— [Customer Name], [Title] at [Company]**

[Brief description of how they used your product and what they achieved]

**Results:**
- 📈 [Metric 1]
- ⚡ [Metric 2]
- 💰 [Metric 3]

[**Read the full case study →**](link)

---

## 📅 Upcoming Events

### [Event Name]
**Date:** [Date and time]
**Format:** Webinar | In-person | Virtual
**Topic:** [Brief description]

[**Register now →**](link)

### [Event Name 2]
**Date:** [Date and time]
**Format:** [Format]

[**Learn more →**](link)

---

## 📚 Resources

### Recently Published

**📖 [eBook/Guide Title]**
[Brief description]
[**Download →**](link)

**📝 [Blog Post Title]**
[Brief description]
[**Read →**](link)

**🎥 [Video/Webinar Title]**
[Brief description]
[**Watch →**](link)

---

## 📊 By the Numbers

**This Month:**

- 📦 **[X]** new features shipped
- 😊 **[X]%** customer satisfaction score
- 🚀 **[X]** new customers joined
- 💬 **[X]** support tickets resolved

---

## 🗣️ From Our Community

### What You're Saying

> "[Customer tweet or testimonial]"
> — @username

> "[Another customer quote]"
> — @username

**Join the conversation:**
- Twitter: [@handle](link)
- LinkedIn: [Company Page](link)
- Community: [Forum/Slack](link)

---

## 🎯 What's Next

**Coming Soon:**
- [ ] [Feature/initiative 1] - [Timeline]
- [ ] [Feature/initiative 2] - [Timeline]
- [ ] [Feature/initiative 3] - [Timeline]

**We'd love your feedback!** [**Take our survey →**](link)

---

## 💬 Quick Links

- [Product Updates](link)
- [Help Center](link)
- [API Docs](link)
- [Blog](link)
- [Community](link)

---

## 📧 Stay Connected

**Follow us:**
- [Twitter](link) | [LinkedIn](link) | [Facebook](link)

**Questions?**
Reply to this email or contact [support@company.com]

---

**You're receiving this because you subscribed to [Company Name] updates.**

[Unsubscribe](link) | [Update preferences](link) | [View in browser](link)

[Company Name] | [Address] | [Website]

---

## Newsletter Tips

**Best Practices:**
- ✅ Consistent schedule (weekly, bi-weekly, monthly)
- ✅ Compelling subject line
- ✅ Mobile-friendly design
- ✅ Clear calls-to-action
- ✅ Personalization when possible
- ✅ Value-first content (not just sales)

**Sections to Consider:**
- Featured story/announcement
- Product updates
- Educational content (tips, how-tos)
- Customer success stories
- Industry news/insights
- Upcoming events
- Team highlights
- Resources and downloads
- Quick wins/metrics
`,

'event': `# Event Plan - [Event Name]

**Event:** [Event Name]
**Date:** [Event Date]
**Time:** [Start] - [End Time]
**Location:** [Venue/Virtual Platform]
**Expected Attendance:** [Number]
**Event Planner:** [Your Name]
**Last Updated:** ${new Date().toLocaleDateString()}

---

## Event Overview

**Purpose:**
[Why are we holding this event? What do we hope to achieve?]

**Event Type:**
- [ ] Conference | [ ] Workshop | [ ] Webinar | [ ] Networking
- [ ] Product Launch | [ ] Team Building | [ ] Trade Show
- [ ] Customer Appreciation | [ ] Training | [ ] Other

**Objectives:**
1. [Objective 1]
2. [Objective 2]
3. [Objective 3]

**Success Metrics:**
- [How we'll measure success - attendance, engagement, leads, etc.]

---

## Event Details

### Date & Time

**Date:** [Day, Month Date, Year]
**Time:** [Start time] - [End time]
**Time Zone:** [Time zone]
**Duration:** [Total hours]

**Schedule:**
- [X:XX AM] - Registration & Check-in
- [X:XX AM] - Welcome & Opening
- [X:XX AM] - [Session 1]
- [X:XX PM] - [Break/Lunch]
- [X:XX PM] - [Session 2]
- [X:XX PM] - [Closing/Networking]

### Location

**Venue:** [Venue name]
**Address:** [Full address]
**Room/Space:** [Specific room or area]
**Capacity:** [Maximum capacity]

**Virtual Details** (if applicable):
- **Platform:** Zoom | Teams | Webex | Other
- **Meeting Link:** [URL]
- **Meeting ID:** [ID number]
- **Password:** [Password]

---

## Attendees

### Target Audience

**Primary Audience:** [Description of who should attend]

**Expected Attendance:** [Number]

**Registration:**
- Registration opens: [Date]
- Registration closes: [Date]
- Registration link: [URL]
- Current registrations: [Number]

### VIP/Special Guests

| Name | Title/Company | Role | Special Needs | Status |
|------|---------------|------|---------------|--------|
| [Name] | [Title] | Keynote Speaker | [Needs] | ✅ Confirmed |
| [Name] | [Title] | Panelist | [Needs] | 🟡 Pending |

---

## Agenda

### Detailed Schedule

**[X:XX AM] - Registration & Welcome Coffee**
- Duration: 30 minutes
- Location: [Area]
- Setup needed: Registration desk, coffee station
- Responsible: @Name

**[X:XX AM] - Opening Keynote: [Title]**
- Duration: 45 minutes
- Speaker: [Name, Title]
- Topic: [Description]
- Setup needed: Main stage, AV, presenter mic
- Responsible: @Name

**[X:XX AM] - Panel Discussion: [Topic]**
- Duration: 60 minutes
- Moderator: [Name]
- Panelists: [Name 1], [Name 2], [Name 3]
- Format: [Presentation + Q&A]
- Setup needed: Panel setup, 4 mics, timer
- Responsible: @Name

**[X:XX PM] - Lunch & Networking**
- Duration: 60 minutes
- Catering: [Vendor/Menu]
- Location: [Area]

**[X:XX PM] - Breakout Sessions** (Concurrent)

**Track A: [Session Title]**
- Room: [Location]
- Speaker: [Name]
- Capacity: [Number]

**Track B: [Session Title]**
- Room: [Location]
- Speaker: [Name]
- Capacity: [Number]

**[X:XX PM] - Closing Remarks & Next Steps**
- Duration: 15 minutes
- Speaker: [Name]

---

## Budget

| Category | Estimated | Actual | Vendor | Status |
|----------|-----------|--------|--------|--------|
| Venue Rental | $[Amount] | | [Venue] | ✅ Paid |
| Catering | $[Amount] | | [Caterer] | 📝 Pending |
| AV Equipment | $[Amount] | | [AV Company] | ✅ Confirmed |
| Speakers/Entertainment | $[Amount] | | | 🟡 In Progress |
| Marketing/Promotion | $[Amount] | | | ✅ Complete |
| Printing (signage, badges) | $[Amount] | | [Printer] | 📝 Pending |
| Swag/Giveaways | $[Amount] | | | 🟡 Ordered |
| Staff/Contractors | $[Amount] | | | |
| Contingency (10%) | $[Amount] | | | |
| **Total** | **$[Total]** | **$[Actual]** | | |

**Revenue** (if applicable):
- Ticket sales: $[Amount] ([X] tickets @ $[Price])
- Sponsorships: $[Amount]
- **Total Revenue:** $[Amount]
- **Net:** $[Revenue - Expenses]

---

## Team & Responsibilities

| Name | Role | Responsibilities | Contact |
|------|------|------------------|---------|
| [Name] | Event Lead | Overall coordination | [Email/Phone] |
| [Name] | Logistics | Venue, catering, setup | [Email/Phone] |
| [Name] | AV/Tech | Equipment, virtual platform | [Email/Phone] |
| [Name] | Registration | Check-in, badges | [Email/Phone] |
| [Name] | Marketing | Promotion, comms | [Email/Phone] |
| [Name] | Speaker Liaison | Speaker coordination | [Email/Phone] |

---

## Vendors & Suppliers

### Venue
- **Name:** [Venue name]
- **Contact:** [Name, phone, email]
- **Contract:** Signed | Pending
- **Deposit:** $[Amount] due [Date]
- **Notes:** [Special requirements]

### Catering
- **Name:** [Caterer]
- **Contact:** [Contact info]
- **Menu:** [Menu details or link]
- **Headcount due:** [Date]
- **Dietary restrictions:** [How handling]

### AV/Technology
- **Name:** [AV company]
- **Contact:** [Contact info]
- **Equipment:** [List of equipment]
- **Setup time:** [When they'll arrive]

### Other Vendors
- [Vendor type]: [Details]

---

## Marketing & Promotion

### Promotion Timeline

- [ ] **[X weeks before]** - Save the date announcement
- [ ] **[X weeks before]** - Registration opens
- [ ] **[X weeks before]** - Early bird promotion
- [ ] **[X week before]** - Final push
- [ ] **[X days before]** - Last chance reminder
- [ ] **Day before** - Final logistics email to attendees
- [ ] **Day after** - Thank you & follow-up

### Channels

- [ ] Email campaigns (to [list/segment])
- [ ] Social media ([platforms])
- [ ] Website/landing page: [URL]
- [ ] Partner promotion
- [ ] Paid advertising: [Where]

### Assets Needed

- [ ] Event logo/branding
- [ ] Social media graphics
- [ ] Email templates
- [ ] Landing page
- [ ] Presentation templates

---

## Logistics Checklist

### Pre-Event (1 week before)

- [ ] Confirm final headcount with caterer
- [ ] Print badges, signage, programs
- [ ] Prepare registration materials
- [ ] Test AV equipment
- [ ] Confirm all speakers
- [ ] Send reminder email to attendees
- [ ] Finalize room setup diagrams
- [ ] Order swag/materials
- [ ] Prepare emergency contact list

### Day Before

- [ ] Final walkthrough of venue
- [ ] Set up registration area
- [ ] Test WiFi/internet
- [ ] Load presentations on computers
- [ ] Prepare welcome bags/swag
- [ ] Charge all devices
- [ ] Print emergency contacts

### Event Day

**Morning Setup:**
- [ ] Arrive [X hours] early
- [ ] Set up registration desk
- [ ] Set up directional signage
- [ ] Test all AV equipment
- [ ] Set up catering area
- [ ] Final room check

**During Event:**
- [ ] Staff registration desk
- [ ] Monitor session timing
- [ ] Manage speaker transitions
- [ ] Handle questions/issues
- [ ] Social media updates
- [ ] Photo/video capture

**End of Day:**
- [ ] Collect evaluation forms
- [ ] Thank speakers and VIPs
- [ ] Pack up materials
- [ ] Venue walkthrough

### Post-Event (within 1 week)

- [ ] Send thank you emails
- [ ] Share photos/recordings
- [ ] Compile feedback
- [ ] Follow up on leads
- [ ] Pay final invoices
- [ ] Post-event report
- [ ] Team debrief

---

## Technology & Equipment

### Required Equipment

- [ ] Projector/screens ([X])
- [ ] Microphones ([X] handheld, [X] lapel, [X] podium)
- [ ] Speakers/sound system
- [ ] Video cameras ([X])
- [ ] Laptops/computers ([X])
- [ ] Clickers/presentation remotes
- [ ] Extension cords/power strips
- [ ] WiFi routers/boosters
- [ ] Charging stations

### Virtual Event Technology (if applicable)

- [ ] Platform license (Zoom/Teams/Webex)
- [ ] Streaming setup
- [ ] Breakout room configuration
- [ ] Q&A/polling tools
- [ ] Virtual backgrounds
- [ ] Recording setup
- [ ] Tech support standby

---

## Contingency Plans

### Backup Plans

**If speaker cancels:**
[Backup plan - substitute speaker, recorded session, etc.]

**If technology fails:**
[Backup plan - backup equipment, printed materials, etc.]

**If attendance is lower than expected:**
[How to adapt]

**If attendance is higher than expected:**
[How to accommodate]

**Weather issues (outdoor/hybrid events):**
[Indoor backup, rescheduling plan]

### Emergency Contacts

- Venue contact: [Name, phone]
- AV tech: [Name, phone]
- Caterer: [Name, phone]
- Security: [Number]
- Medical: [Number]
- Event lead: [Name, phone]

---

## Post-Event

### Evaluation

**Attendee Survey:**
- Survey link: [URL]
- Target response rate: [%]
- Key questions: [List]

**Success Metrics:**

| Metric | Target | Actual | Status |
|--------|--------|--------|--------|
| Attendance | [Number] | | |
| Satisfaction score | [X]/5 | | |
| Leads generated | [Number] | | |
| Social media reach | [Number] | | |

### Follow-Up

- [ ] Thank you email to attendees ([Date])
- [ ] Thank you to speakers ([Date])
- [ ] Share presentation slides/recordings ([Date])
- [ ] Follow up on leads ([Date])
- [ ] Compile event report ([Date])
- [ ] Share photos/highlights ([Date])

### Lessons Learned

**What went well:**
- [Success 1]
- [Success 2]

**What could improve:**
- [Improvement 1]
- [Improvement 2]

**For next time:**
- [Action item 1]
- [Action item 2]

---

**Event Planner:** [Your Name] - [Email] - [Phone]
**Questions?** Contact the event team at [email]
`,

'training': `# Training Material - [Course/Topic Name]

**Course Title:** [Full course title]
**Version:** 1.0
**Last Updated:** ${new Date().toLocaleDateString()}
**Duration:** [Total hours/days]
**Level:** Beginner | Intermediate | Advanced
**Instructor:** [Your Name]

---

## Course Overview

### Description

[2-3 paragraphs describing what this training covers and why it's valuable]

### Learning Objectives

By the end of this training, participants will be able to:

1. [Specific, measurable learning objective 1]
2. [Specific, measurable learning objective 2]
3. [Specific, measurable learning objective 3]
4. [Specific, measurable learning objective 4]
5. [Specific, measurable learning objective 5]

### Prerequisites

**Required:**
- [Prerequisite knowledge/skill 1]
- [Prerequisite knowledge/skill 2]

**Recommended:**
- [Nice-to-have knowledge/skill 1]
- [Nice-to-have knowledge/skill 2]

---

## Target Audience

**Who should attend:**
- [Role/persona 1]
- [Role/persona 2]
- [Role/persona 3]

**Who will benefit most:**
[Description of ideal participants]

---

## Course Outline

### Module 1: [Module Title]
**Duration:** [X hours]

**Objectives:**
- [What learners will achieve in this module]

**Topics Covered:**
1. **[Topic 1.1]** (X min)
   - [Subtopic detail]
   - [Subtopic detail]

2. **[Topic 1.2]** (X min)
   - [Subtopic detail]
   - [Subtopic detail]

3. **[Topic 1.3]** (X min)
   - [Subtopic detail]

**Activities:**
- 📝 Exercise: [Exercise name and description]
- 💬 Discussion: [Discussion topic]
- 🎯 Quiz: [Quiz on module topics]

**Resources:**
- [Handout 1]
- [Video tutorial]
- [Reference guide]

---

### Module 2: [Module Title]
**Duration:** [X hours]

**Objectives:**
- [Learning objective]

**Topics Covered:**
1. **[Topic 2.1]** (X min)
   - [Subtopic]

2. **[Topic 2.2]** (X min)
   - [Subtopic]

**Hands-On Lab:**
- **Lab 1:** [Lab title and description]
  - Duration: [X min]
  - What you'll do: [Brief description]
  - Materials needed: [List]

**Activities:**
- 🔧 Hands-on practice: [Activity description]
- 👥 Group exercise: [Activity description]

---

### Module 3: [Module Title]
**Duration:** [X hours]

[Same structure as above]

---

## Detailed Session Plan

### Session 1: [Title]

**Time:** [Duration]
**Format:** Lecture | Workshop | Lab | Discussion

#### Introduction (5 min)
- Welcome and objectives
- Icebreaker: [Activity]

#### Content Delivery (30 min)

**Key Concepts:**

**Concept 1: [Name]**
[Explanation of the concept]

**Why it matters:**
[Relevance and application]

**Example:**
[Real-world example or case study]

**Concept 2: [Name]**
[Explanation]

#### Demonstration (15 min)
[Step-by-step demonstration of skill/process]

1. [Step 1]
2. [Step 2]
3. [Step 3]

**Pro Tips:**
- 💡 [Helpful tip 1]
- 💡 [Helpful tip 2]

#### Practice Activity (20 min)

**Exercise: [Exercise Name]**

**Objective:** [What participants will practice]

**Instructions:**
1. [Step 1]
2. [Step 2]
3. [Step 3]

**Success Criteria:**
- [ ] [Criterion 1]
- [ ] [Criterion 2]

#### Q&A and Wrap-Up (10 min)
- Review key takeaways
- Answer questions
- Preview next session

---

## Exercises & Activities

### Exercise 1: [Exercise Name]

**Duration:** [X minutes]
**Format:** Individual | Pairs | Groups
**Difficulty:** ⭐⭐⭐☆☆

**Objective:**
[What this exercise teaches]

**Scenario:**
[Background/context for the exercise]

**Instructions:**
1. [Step-by-step instructions]
2. [Step]
3. [Step]

**Deliverable:**
[What participants should produce]

**Discussion Questions:**
- [Question 1]
- [Question 2]

**Instructor Notes:**
[Tips for facilitating this exercise]

---

### Exercise 2: [Exercise Name]

[Same structure]

---

### Exercise 3: [Exercise Name]

[Same structure]

---

## Knowledge Checks

### Quiz 1: [Module Name] Assessment

**Instructions:** Select the best answer for each question.

1. **[Question]**
   - [ ] A) [Option]
   - [ ] B) [Option]
   - [x] C) [Correct option]
   - [ ] D) [Option]

2. **[Question]**
   - [ ] A) [Option]
   - [x] B) [Correct option]
   - [ ] C) [Option]
   - [ ] D) [Option]

3. **[Question]**
   - [x] A) [Correct option]
   - [ ] B) [Option]
   - [ ] C) [Option]
   - [ ] D) [Option]

4. **True or False: [Statement]**
   - [x] True
   - [ ] False
   - **Explanation:** [Why this is true/false]

5. **Scenario-based:** [Present a scenario]
   
   What would you do?
   - [ ] A) [Option]
   - [ ] B) [Option]
   - [x] C) [Correct option]
   - [ ] D) [Option]

**Answer Key:**
[Answers with explanations]

---

## Resources & Materials

### Required Materials

**For Participants:**
- [ ] Laptop/computer
- [ ] [Software/tools to install]
- [ ] Course workbook
- [ ] Account access: [System/platform]

**For Instructor:**
- [ ] Presentation slides
- [ ] Demonstration files
- [ ] Exercise materials
- [ ] Assessment forms
- [ ] Attendance sheet

### Downloads

- 📥 [Course slides](link)
- 📥 [Workbook PDF](link)
- 📥 [Exercise files](link)
- 📥 [Cheat sheet](link)
- 📥 [Additional resources](link)

### Recommended Reading

1. **[Book/Article Title]** by [Author]
   - [Brief description]
   - Link: [URL]

2. **[Resource Title]**
   - [Description]
   - Link: [URL]

### Tools & Software

| Tool | Purpose | Download Link |
|------|---------|---------------|
| [Tool 1] | [What it's for] | [URL] |
| [Tool 2] | [What it's for] | [URL] |

---

## Assessment & Certification

### Assessment Methods

- **Quizzes:** [X] quizzes throughout course
- **Hands-on Labs:** [X] practical exercises
- **Final Project:** [Description]
- **Participation:** Active engagement in discussions

### Grading Criteria

| Component | Weight | Pass Threshold |
|-----------|--------|----------------|
| Attendance & Participation | 20% | Required |
| Module Quizzes | 30% | 70% |
| Hands-on Exercises | 30% | Completion |
| Final Assessment | 20% | 70% |

**To Pass:**
- Overall score of 70% or higher
- Completion of all hands-on exercises
- Attendance at [%] of sessions

### Certification

**Upon successful completion, participants receive:**
- Certificate of Completion
- Digital badge (if applicable)
- [X] Continuing Education Credits (if applicable)

**Certificate includes:**
- Participant name
- Course title
- Completion date
- Instructor signature
- Unique credential ID

---

## Facilitation Guide

### Classroom Setup

**Room Arrangement:** U-shape | Theater | Pods | Classroom
**Technology Needed:**
- Projector/screen
- Whiteboard/flipcharts
- WiFi access
- Power outlets for laptops

**Materials Setup:**
- [Setup requirement 1]
- [Setup requirement 2]

### Timing Guidelines

| Day | Time | Activity |
|-----|------|----------|
| Day 1 | 9:00-10:30 | Module 1 |
| | 10:30-10:45 | Break |
| | 10:45-12:00 | Module 2 |
| | 12:00-1:00 | Lunch |
| | 1:00-2:30 | Module 3 |
| | 2:30-2:45 | Break |
| | 2:45-4:00 | Hands-on Lab |

### Troubleshooting

**Common Issues:**

**Issue:** Participants can't access [system/tool]
**Solution:** [How to resolve]

**Issue:** Exercise taking longer than planned
**Solution:** [Adjustment strategy]

**Issue:** Wide range of skill levels
**Solution:** [Differentiation approach]

---

## Feedback & Improvement

### Course Evaluation

**End-of-Course Survey:**

1. How would you rate the overall quality of this training?
   - [ ] Excellent
   - [ ] Good
   - [ ] Average
   - [ ] Below Average
   - [ ] Poor

2. The course content was relevant to my work:
   - [ ] Strongly Agree
   - [ ] Agree
   - [ ] Neutral
   - [ ] Disagree
   - [ ] Strongly Disagree

3. The instructor was knowledgeable and effective:
   - [ ] Strongly Agree
   - [ ] Agree
   - [ ] Neutral
   - [ ] Disagree
   - [ ] Strongly Disagree

4. What was the most valuable part of this training?
   [Open text]

5. What could be improved?
   [Open text]

6. Would you recommend this course to colleagues?
   - [ ] Yes
   - [ ] No
   - [ ] Maybe

---

## Appendix

### Glossary

**[Term 1]:** [Definition]
**[Term 2]:** [Definition]
**[Term 3]:** [Definition]

### FAQs

**Q: [Common question]**
A: [Answer]

**Q: [Common question]**
A: [Answer]

### Additional Practice

[Extra exercises or challenges for advanced learners]

---

**Course Developer:** [Your Name]
**Contact:** [Email]
**Support:** [How to get help after training]
**Next Session:** [Date, if recurring]
`,

'workshop': `# Workshop Agenda - [Workshop Title]

**Workshop:** [Title]
**Date:** ${new Date().toLocaleDateString()}
**Time:** [Start] - [End]
**Location:** [Location/Virtual Platform]
**Facilitator:** [Your Name]
**Participants:** [Number expected]

---

## Workshop Overview

### Purpose

[1-2 sentences explaining why this workshop is being held and what you hope to accomplish]

### Objectives

By the end of this workshop, participants will have:

- [ ] [Concrete deliverable or outcome 1]
- [ ] [Concrete deliverable or outcome 2]
- [ ] [Concrete deliverable or outcome 3]

### Expected Outcomes

**Tangible Deliverables:**
- [Document, plan, decision, prototype, etc.]
- [Another deliverable]

**Intangible Outcomes:**
- [Alignment, shared understanding, team building, etc.]

---

## Logistics

**Format:** In-Person | Virtual | Hybrid
**Duration:** [X hours]
**Platform:** [Zoom/Teams/In-person venue]
**Materials Needed:** [List]

### Pre-Work (send to participants in advance)

- [ ] Review [document/background info]
- [ ] Complete [pre-workshop survey/questionnaire]
- [ ] Come prepared with [examples, ideas, questions]
- [ ] Install/access [tool or platform]

---

## Participants

### Attendees

| Name | Role | Department | Contribution |
|------|------|------------|--------------|
| [Name] | [Role] | [Dept] | [Why they're here] |
| [Name] | [Role] | [Dept] | [Expertise/perspective] |
| [Name] | [Role] | [Dept] | [Decision-maker/stakeholder] |

**Total:** [X] participants

### Roles During Workshop

- **Facilitator:** [Name] - Guide discussion, manage time
- **Note-taker:** [Name] - Document decisions and action items
- **Timekeeper:** [Name] - Keep sessions on track

---

## Detailed Agenda

### 🎯 Session 1: Welcome & Context (15 min)

**Time:** [Start time] - [End time]

**Objectives:**
- Set the stage for productive collaboration
- Align on goals and expected outcomes

**Agenda:**
1. **Welcome & Introductions** (5 min)
   - Quick round of introductions
   - Icebreaker: [Question or activity]

2. **Workshop Goals** (5 min)
   - Review objectives
   - Share agenda
   - Set ground rules

3. **Context & Background** (5 min)
   - Why we're here
   - What's at stake
   - Current situation

**Materials:**
- Slide deck
- Digital whiteboard

---

### 🧠 Session 2: [Activity Name] (30 min)

**Time:** [Start time] - [End time]

**Objectives:**
- [What this session aims to achieve]

**Format:** Brainstorming | Discussion | Design Sprint | Problem-Solving

**Agenda:**

**Part 1: Diverge** (15 min)
- Individual brainstorming
- Silent idea generation
- Use sticky notes or digital board

**Prompts:**
- [Prompt/question 1]
- [Prompt/question 2]

**Part 2: Converge** (15 min)
- Share ideas round-robin
- Group similar ideas
- Dot voting on priorities

**Facilitation Tips:**
- ⏰ Set timer for each phase
- 🤐 Encourage "yes, and..." thinking
- ✋ Park off-topic items in "parking lot"

**Tools:**
- Miro/Mural board
- Sticky notes (physical)
- Timer

---

### 💬 Session 3: [Deep Dive Topic] (45 min)

**Time:** [Start time] - [End time]

**Format:** Discussion | Workshop | Analysis

**Guiding Questions:**
1. [Question 1 to explore]
2. [Question 2 to explore]
3. [Question 3 to explore]

**Activity Breakdown:**

**0-10 min:** Frame the topic
- Present context/data
- Define scope

**10-30 min:** Small group discussions
- Break into [X] groups of [X-X] people
- Each group tackles: [Specific aspect]
- Capture on worksheets

**Groups:**
- **Group 1:** [Focus area] - Facilitator: [Name]
- **Group 2:** [Focus area] - Facilitator: [Name]
- **Group 3:** [Focus area] - Facilitator: [Name]

**30-45 min:** Report back & synthesize
- Each group shares (5 min each)
- Facilitator captures themes
- Group discussion on findings

**Deliverable:**
[What should result from this session]

---

### ☕ Break (15 min)

**Time:** [Start time] - [End time]

---

### 🎨 Session 4: [Hands-On Activity] (60 min)

**Time:** [Start time] - [End time]

**Format:** Design Sprint | Prototyping | Planning | Strategy

**Objective:**
[What we'll create/decide in this session]

**Process:**

**Step 1: Define** (15 min)
- Clarify the challenge/opportunity
- Set success criteria
- Establish constraints

**Step 2: Sketch/Draft** (20 min)
- Individual or pair work
- Create [mockup/outline/plan]
- Use [tool or template]

**Step 3: Share & Critique** (15 min)
- Gallery walk or presentations
- Constructive feedback
- Capture insights

**Step 4: Refine** (10 min)
- Incorporate feedback
- Make decisions
- Align on direction

**Materials Needed:**
- [Template/worksheet]
- [Tools: markers, paper, software]
- [Reference materials]

**Deliverable:**
[Tangible output from this session]

---

### 🗳️ Session 5: Decision Making (30 min)

**Time:** [Start time] - [End time]

**Objective:**
- Make decisions on [X, Y, Z]
- Build consensus

**Process:**

**Decision Framework:**
[Which decision-making method: Consensus, Majority vote, RACI, Weighted criteria, etc.]

**Decisions to Make:**

**Decision 1: [Description]**
- **Options:**
  - [ ] Option A: [Description]
  - [ ] Option B: [Description]
  - [ ] Option C: [Description]
- **Decision:** [To be filled in workshop]
- **Rationale:** [Why]

**Decision 2: [Description]**
[Same structure]

**Voting Method:**
[Describe how votes will be cast and tallied]

---

### 📋 Session 6: Action Planning (30 min)

**Time:** [Start time] - [End time]

**Objective:**
- Define concrete next steps
- Assign ownership
- Set timelines

**Activity:**

Create action plan using this format:

| Action Item | Owner | Deadline | Success Criteria | Dependencies |
|-------------|-------|----------|------------------|--------------|
| [Action 1] | @Name | [Date] | [How we know it's done] | [What's needed] |
| [Action 2] | @Name | [Date] | [Criteria] | [Dependencies] |
| [Action 3] | @Name | [Date] | [Criteria] | [Dependencies] |

**Follow-Up Plan:**
- Next check-in: [Date]
- How we'll track progress: [Method]
- Communication plan: [How often, which channel]

---

### 🎬 Session 7: Wrap-Up & Reflection (15 min)

**Time:** [Start time] - [End time]

**Agenda:**

1. **Recap** (5 min)
   - Review what we accomplished
   - Confirm decisions made
   - Review action items

2. **Reflection** (5 min)
   - What went well?
   - What surprised us?
   - What are we taking away?

3. **Next Steps** (5 min)
   - Immediate next steps
   - When we'll meet again
   - How to stay connected

4. **Feedback**
   - Quick workshop evaluation
   - Plus/Delta (what to keep, what to change)

---

## Workshop Materials

### Templates & Worksheets

- [ ] [Worksheet 1]: [Purpose]
- [ ] [Template 2]: [Purpose]
- [ ] [Canvas/Framework 3]: [Purpose]

### Digital Tools

- **Collaboration:** Miro | Mural | Jamboard
- **Documentation:** Google Docs | Notion | Confluence
- **Video:** Zoom | Teams | Meet
- **Voting/Polling:** Slido | Mentimeter | Zoom polls

### Physical Materials (if in-person)

- [ ] Sticky notes (multiple colors)
- [ ] Markers (enough for all participants)
- [ ] Flip charts or large paper
- [ ] Dots for voting
- [ ] Printed handouts
- [ ] Name tags
- [ ] Snacks/refreshments

---

## Ground Rules

**Workshop Norms:**

- 📱 **Devices down** - Be present and engaged
- 🎯 **Stay on topic** - Use parking lot for tangents
- ⏰ **Respect time** - Start and end on schedule
- 💬 **One conversation** - No side discussions
- 🤔 **All ideas welcome** - No bad ideas in brainstorming
- 🙋 **Equal participation** - Everyone's voice matters
- ✍️ **Make it visual** - Draw, diagram, don't just talk
- 🎯 **Focus on outcomes** - We're here to make progress

---

## Facilitator Notes

### Preparation Checklist

**1 Week Before:**
- [ ] Send calendar invite with pre-work
- [ ] Prepare materials and templates
- [ ] Set up digital collaboration spaces
- [ ] Confirm attendee list

**1 Day Before:**
- [ ] Send reminder with agenda and objectives
- [ ] Test technology/platform
- [ ] Prepare facilitation deck
- [ ] Review participant pre-work

**Day Of:**
- [ ] Arrive/login 15 min early
- [ ] Set up room/digital space
- [ ] Test screen share, breakout rooms
- [ ] Welcome early arrivals

### Facilitation Tips

**Keep Energy High:**
- Vary activities (individual, pairs, full group)
- Use timers to create urgency
- Take breaks every 60-90 minutes
- Stand up activities when possible

**Manage Difficult Dynamics:**
- **Dominator:** Thank them, redirect to others
- **Quiet participant:** Direct question, breakout pairs
- **Off-topic:** Acknowledge, park, move on
- **Debate:** Capture both sides, move to next topic

**Stay on Time:**
- Visible timer/clock
- Give time warnings ("5 minutes left")
- Be willing to adjust in real-time
- Protect time for action planning

---

## Follow-Up

### Immediately After

- [ ] Send thank you email
- [ ] Share notes and deliverables
- [ ] Distribute action item tracker
- [ ] Send workshop evaluation survey

### Within 1 Week

- [ ] Compile and distribute summary
- [ ] Share any additional resources
- [ ] Schedule follow-up meeting
- [ ] Begin tracking action items

### Ongoing

- [ ] Check in on action items
- [ ] Share progress updates
- [ ] Adjust plans as needed

---

## Evaluation

**Workshop Effectiveness:**

**Immediately after (quick poll):**
- How would you rate this workshop? ⭐⭐⭐⭐⭐
- Did we achieve our objectives? Yes | Partially | No
- What's one thing you're taking away?

**Follow-up survey (within 3 days):**

1. The workshop was a good use of my time
   - [ ] Strongly Agree → [ ] Strongly Disagree

2. We made progress on [workshop goal]
   - [ ] Strongly Agree → [ ] Strongly Disagree

3. The facilitation was effective
   - [ ] Strongly Agree → [ ] Strongly Disagree

4. I am clear on my next steps
   - [ ] Strongly Agree → [ ] Strongly Disagree

5. What worked well?
   [Open response]

6. What could be improved?
   [Open response]

---

## Appendix

### Parking Lot

*Items to revisit later:*
- [Topic/question parked during workshop]
- [Topic/question parked during workshop]

### Reference Materials

- [Link to background document]
- [Link to related project]
- [Link to research/data]

---

**Facilitator:** [Your Name] - [Email]
**Questions?** Contact [email] before the workshop
**Workshop Notes:** [Link to shared doc]
`,

'invoice': `# INVOICE

**Invoice #:** INV-${Date.now().toString().slice(-6)}
**Date:** ${new Date().toLocaleDateString()}
**Due Date:** [Payment due date]

---

## From

**[Your Company Name]**
[Your Address]
[City, State ZIP]
[Country]

**Email:** [your-email@company.com]
**Phone:** [Your phone number]
**Tax ID:** [Your tax/VAT ID]

---

## Bill To

**[Client Company Name]**
[Client Address]
[City, State ZIP]
[Country]

**Attention:** [Client Contact Name]
**Email:** [client@email.com]

---

## Invoice Details

**Payment Terms:** Net 30 | Net 15 | Due on Receipt
**Purchase Order:** [PO Number, if applicable]
**Project:** [Project name or reference]

---

## Items

| Description | Quantity | Rate | Amount |
|-------------|----------|------|--------|
| [Service/Product 1] | 1 | $[0.00] | $[0.00] |
| [Service/Product 2] | [Qty] | $[0.00] | $[0.00] |
| [Service/Product 3] | [Qty] | $[0.00] | $[0.00] |
| | | | |
| | | | |

---

## Summary

| | |
|--------------------------|----------:|
| **Subtotal** | $[0.00] |
| **Tax ([X]%)** | $[0.00] |
| **Discount** | -$[0.00] |
| **Total** | **$[0.00]** |
| **Amount Paid** | -$[0.00] |
| **Balance Due** | **$[0.00]** |

---

## Payment Instructions

**Method 1: Bank Transfer**
- Bank Name: [Bank name]
- Account Name: [Account name]
- Account Number: [Account number]
- Routing Number: [Routing number]
- SWIFT/BIC: [SWIFT code]

**Method 2: PayPal**
- PayPal email: [paypal@email.com]

**Method 3: Check**
- Make checks payable to: [Company name]
- Mail to: [Mailing address]

---

## Terms & Conditions

1. Payment is due within [X] days of invoice date
2. Late payments may incur a [X]% monthly fee
3. Please include invoice number with payment
4. All amounts are in [USD/EUR/etc.]

---

## Notes

[Any additional notes, thank you message, or special instructions]

---

**Questions about this invoice?**
Contact: [Your Name] - [Email] - [Phone]

**Thank you for your business!**
`,

'budget': `# Budget Plan - [Project/Department Name]

**Period:** [Start Date] - [End Date]
**Prepared By:** [Your Name]
**Date:** ${new Date().toLocaleDateString()}
**Department:** [Department/Project Name]

---

## Budget Summary

| Category | Planned | Actual | Variance | % Used |
|----------|---------|--------|----------|--------|
| **Personnel** | $[Amount] | $[Amount] | $[+/-Amount] | [X]% |
| **Operations** | $[Amount] | $[Amount] | $[+/-Amount] | [X]% |
| **Marketing** | $[Amount] | $[Amount] | $[+/-Amount] | [X]% |
| **Technology** | $[Amount] | $[Amount] | $[+/-Amount] | [X]% |
| **Other** | $[Amount] | $[Amount] | $[+/-Amount] | [X]% |
| **Total** | **$[Total]** | **$[Total]** | **$[+/-]** | **[X]%** |

**Status:** 🟢 On Budget | 🟡 At Risk | 🔴 Over Budget

---

## Detailed Budget Breakdown

### 👥 Personnel Costs

| Item | Annual | Monthly | Actual | Variance |
|------|--------|---------|--------|----------|
| Salaries | $[Amount] | $[Amount] | $[Amount] | $[+/-] |
| Benefits | $[Amount] | $[Amount] | $[Amount] | $[+/-] |
| Contractors | $[Amount] | $[Amount] | $[Amount] | $[+/-] |
| Training | $[Amount] | $[Amount] | $[Amount] | $[+/-] |
| Recruitment | $[Amount] | $[Amount] | $[Amount] | $[+/-] |
| **Subtotal** | **$[Total]** | **$[Total]** | **$[Total]** | **$[+/-]** |

---

### 🏢 Operations

| Item | Annual | Monthly | Actual | Variance |
|------|--------|---------|--------|----------|
| Office Rent | $[Amount] | $[Amount] | $[Amount] | $[+/-] |
| Utilities | $[Amount] | $[Amount] | $[Amount] | $[+/-] |
| Supplies | $[Amount] | $[Amount] | $[Amount] | $[+/-] |
| Equipment | $[Amount] | $[Amount] | $[Amount] | $[+/-] |
| Insurance | $[Amount] | $[Amount] | $[Amount] | $[+/-] |
| Travel | $[Amount] | $[Amount] | $[Amount] | $[+/-] |
| **Subtotal** | **$[Total]** | **$[Total]** | **$[Total]** | **$[+/-]** |

---

### 📢 Marketing & Sales

| Item | Annual | Monthly | Actual | Variance |
|------|--------|---------|--------|----------|
| Advertising | $[Amount] | $[Amount] | $[Amount] | $[+/-] |
| Content Creation | $[Amount] | $[Amount] | $[Amount] | $[+/-] |
| Events | $[Amount] | $[Amount] | $[Amount] | $[+/-] |
| Tools/Software | $[Amount] | $[Amount] | $[Amount] | $[+/-] |
| Agency Fees | $[Amount] | $[Amount] | $[Amount] | $[+/-] |
| **Subtotal** | **$[Total]** | **$[Total]** | **$[Total]** | **$[+/-]** |

---

### 💻 Technology

| Item | Annual | Monthly | Actual | Variance |
|------|--------|---------|--------|----------|
| Software Licenses | $[Amount] | $[Amount] | $[Amount] | $[+/-] |
| Cloud Services | $[Amount] | $[Amount] | $[Amount] | $[+/-] |
| Development | $[Amount] | $[Amount] | $[Amount] | $[+/-] |
| IT Support | $[Amount] | $[Amount] | $[Amount] | $[+/-] |
| Hardware | $[Amount] | $[Amount] | $[Amount] | $[+/-] |
| **Subtotal** | **$[Total]** | **$[Total]** | **$[Total]** | **$[+/-]** |

---

## Monthly Breakdown

| Month | Planned | Actual | Variance | Cumulative |
|-------|---------|--------|----------|------------|
| January | $[Amount] | $[Amount] | $[+/-] | $[Amount] |
| February | $[Amount] | $[Amount] | $[+/-] | $[Amount] |
| March | $[Amount] | $[Amount] | $[+/-] | $[Amount] |
| April | $[Amount] | $[Amount] | $[+/-] | $[Amount] |
| May | $[Amount] | $[Amount] | $[+/-] | $[Amount] |
| June | $[Amount] | $[Amount] | $[+/-] | $[Amount] |
| July | $[Amount] | $[Amount] | $[+/-] | $[Amount] |
| August | $[Amount] | $[Amount] | $[+/-] | $[Amount] |
| September | $[Amount] | $[Amount] | $[+/-] | $[Amount] |
| October | $[Amount] | $[Amount] | $[+/-] | $[Amount] |
| November | $[Amount] | $[Amount] | $[+/-] | $[Amount] |
| December | $[Amount] | $[Amount] | $[+/-] | $[Amount] |
| **Total** | **$[Total]** | **$[Total]** | **$[+/-]** | |

---

## Revenue Projections

| Source | Q1 | Q2 | Q3 | Q4 | Annual |
|--------|-----|-----|-----|-----|--------|
| Product Sales | $[Amount] | $[Amount] | $[Amount] | $[Amount] | $[Total] |
| Services | $[Amount] | $[Amount] | $[Amount] | $[Amount] | $[Total] |
| Subscriptions | $[Amount] | $[Amount] | $[Amount] | $[Amount] | $[Total] |
| Other | $[Amount] | $[Amount] | $[Amount] | $[Amount] | $[Total] |
| **Total Revenue** | **$[Total]** | **$[Total]** | **$[Total]** | **$[Total]** | **$[Total]** |

---

## Financial Metrics

**Burn Rate:** $[Amount]/month
**Runway:** [X] months
**Break-even Point:** [Month/Quarter/Year]

**Key Ratios:**
- Operating Margin: [X]%
- Profit Margin: [X]%
- ROI: [X]%

---

## Assumptions

1. [Assumption about revenue growth]
2. [Assumption about costs]
3. [Assumption about market conditions]
4. [Assumption about headcount]
5. [Other key assumptions]

---

## Risks & Contingencies

| Risk | Impact | Mitigation | Contingency Budget |
|------|--------|------------|-------------------|
| [Risk 1] | $[Amount] | [Strategy] | $[Amount] |
| [Risk 2] | $[Amount] | [Strategy] | $[Amount] |

**Total Contingency Reserve:** $[Amount] ([X]% of total budget)

---

## Approval

| Role | Name | Signature | Date |
|------|------|-----------|------|
| Prepared By | [Your Name] | | ${new Date().toLocaleDateString()} |
| Reviewed By | [Manager Name] | | |
| Approved By | [Executive Name] | | |

---

**Next Review:** [Date]
**Budget Owner:** [Your Name] - [Email]
`,

'cover-letter': `# Cover Letter

**[Your Full Name]**
[Your Address]
[City, State ZIP]
[Your Email]
[Your Phone]
[LinkedIn URL]

${new Date().toLocaleDateString()}

**[Hiring Manager Name]**
[Title]
[Company Name]
[Company Address]
[City, State ZIP]

---

Dear [Hiring Manager Name / Hiring Team],

## Opening Paragraph

[Strong opening that grabs attention. Mention the position you're applying for and how you found it. Include a compelling reason why you're interested in this specific role at this specific company.]

I am writing to express my strong interest in the [Job Title] position at [Company Name], which I discovered through [where you found the job]. With [X years] of experience in [relevant field/industry] and a proven track record of [key achievement], I am excited about the opportunity to contribute to [something specific about the company's mission, product, or culture].

---

## Body Paragraph 1: Your Relevant Experience

[Highlight your most relevant experience. Use specific examples and quantifiable achievements. Connect your experience directly to the job requirements.]

In my current role as [Current Title] at [Current Company], I have [describe major responsibility or project]. Specifically, I [specific achievement with metrics]:
- [Achievement 1 with numbers/impact]
- [Achievement 2 with numbers/impact]
- [Achievement 3 with numbers/impact]

This experience has prepared me to [how it relates to the new role].

---

## Body Paragraph 2: Your Skills & Value

[Discuss specific skills that match the job description. Explain how you'll add value to the company. Show you understand their challenges.]

What particularly excites me about this opportunity is [specific aspect of the role or company]. I bring [specific skills/expertise] that would be valuable for [company goal or challenge you've researched]. For example:

- **[Skill 1]:** [Brief example of how you've used this skill effectively]
- **[Skill 2]:** [Brief example with results]
- **[Skill 3]:** [Brief example with impact]

I'm particularly drawn to [Company Name]'s [mention something specific about their product, culture, mission, or recent achievement], and I believe my background in [relevant area] aligns perfectly with your goals.

---

## Body Paragraph 3: Why This Company

[Show you've done your research. Explain why you want to work for THIS company specifically, not just any company. Connect your values to theirs.]

I've been following [Company Name]'s work in [specific area], and I'm impressed by [specific accomplishment, product, or initiative]. Your commitment to [value/mission] resonates strongly with my professional philosophy. I'm particularly excited about [upcoming project, expansion, or challenge you've researched], and I'm confident that my experience with [relevant experience] would enable me to make an immediate impact.

What sets me apart is [unique combination of skills, experience, or perspective]. I thrive in [type of environment the company offers], and I'm energized by [type of challenges the role involves].

---

## Closing Paragraph

[Reiterate your interest and enthusiasm. Include a call to action. Thank them for their consideration.]

I would welcome the opportunity to discuss how my background, skills, and enthusiasms align with [Company Name]'s goals. I'm confident that my [key strengths] combined with my passion for [relevant area] would make me a valuable addition to your team.

Thank you for considering my application. I look forward to the possibility of discussing this exciting opportunity with you. I'm available for an interview at your convenience and can be reached at [phone] or [email].

---

Sincerely,

**[Your Full Name]**

---

## Attachments
- Resume
- Portfolio (if applicable)
- [Other relevant documents]

---

## Tips for Customization

**Research the Company:**
- Visit their website, read recent news
- Check their social media and blog
- Understand their products/services
- Learn about their culture and values

**Tailor Your Letter:**
- Use keywords from the job description
- Address specific requirements they mentioned
- Show how you solve their problems
- Be specific, not generic

**Keep It Concise:**
- Aim for 3-4 paragraphs
- One page maximum
- Clear, direct language
- No fluff or clichés

**Proofread Carefully:**
- No typos or grammar errors
- Correct company name and hiring manager
- Professional tone throughout
- Have someone else review it
`,

'agenda': `# Meeting Agenda

**Meeting:** [Meeting Title]
**Date:** ${new Date().toLocaleDateString()}
**Time:** [Start Time] - [End Time] ([Duration])
**Location:** [Room/Virtual Link]
**Organized By:** [Your Name]

---

## Attendees

**Required:**
- [Name 1] - [Role]
- [Name 2] - [Role]
- [Name 3] - [Role]

**Optional:**
- [Name 4] - [Role]
- [Name 5] - [Role]

**Meeting Roles:**
- **Facilitator:** [Name]
- **Note-taker:** [Name]
- **Timekeeper:** [Name]

---

## Meeting Objectives

**Primary Goal:** [What you want to accomplish in this meeting]

**Success Criteria:**
- [ ] [Concrete outcome 1]
- [ ] [Concrete outcome 2]
- [ ] [Decision to be made]

---

## Pre-Meeting Preparation

**Please review before the meeting:**
- [ ] [Document 1] - [Link]
- [ ] [Document 2] - [Link]
- [ ] [Previous meeting notes] - [Link]

**Come prepared to discuss:**
- [Topic 1]
- [Topic 2]

---

## Agenda Items

### 1. Welcome & Check-In (5 min) - [Start Time]

**Owner:** [Facilitator Name]

- Quick round of intros (if needed)
- Review agenda and objectives
- Any urgent items to add?

---

### 2. [Topic 1] (15 min) - [Time]

**Owner:** [Presenter Name]
**Type:** Discussion | Decision | Update | Brainstorm

**Context:**
[Brief background on this topic]

**Questions to Address:**
1. [Question 1]
2. [Question 2]
3. [Question 3]

**Expected Outcome:**
[What should result from this discussion]

**Materials:**
- [Link to relevant document]
- [Link to data/presentation]

---

### 3. [Topic 2] (20 min) - [Time]

**Owner:** [Presenter Name]
**Type:** Discussion | Decision | Update | Brainstorm

**Context:**
[Background information]

**Discussion Points:**
- [Point 1]
- [Point 2]
- [Point 3]

**Decision Needed:**
[Specific decision to be made, if applicable]

**Options:**
- [ ] Option A: [Description]
- [ ] Option B: [Description]
- [ ] Option C: [Description]

**Expected Outcome:**
[What we need to accomplish]

---

### 4. [Topic 3] (15 min) - [Time]

**Owner:** [Presenter Name]
**Type:** Discussion | Decision | Update | Brainstorm

[Same structure as above]

---

### 5. Action Items Review (10 min) - [Time]

**Owner:** [Facilitator Name]

- Review decisions made
- Assign action items with owners and due dates
- Confirm next steps
- Identify any blockers

---

### 6. Next Steps & Closing (5 min) - [Time]

**Owner:** [Facilitator Name]

- Summarize key takeaways
- Confirm next meeting (if recurring)
- Final questions or concerns
- Thank everyone for their time

---

## Parking Lot

*Items to table for later discussion:*
- [Topic to revisit]
- [Topic to revisit]

---

## Action Items (To be filled during meeting)

| Action Item | Owner | Due Date | Status |
|-------------|-------|----------|--------|
| | | | 🟡 Pending |
| | | | 🟡 Pending |
| | | | 🟡 Pending |

---

## Decisions Made (To be filled during meeting)

1. **[Decision topic]**
   - Decision: [What was decided]
   - Rationale: [Why]
   - Next steps: [What happens now]

---

## Notes Section (To be filled during meeting)

### [Topic 1]
[Notes from discussion]

### [Topic 2]
[Notes from discussion]

---

## Follow-Up

**Meeting notes will be shared:** [Within X hours/days]
**Next meeting:** [Date and time, if applicable]
**Questions?** Contact [Your Name] - [Email]

---

## Meeting Ground Rules

- 📱 Cameras on, phones away
- ⏰ Start and end on time
- 🎯 Stay on topic
- 💬 One conversation at a time
- ✋ Raise hand to speak (in virtual meetings)
- ✅ Decisions require consensus/majority vote

---

## Virtual Meeting Details (if applicable)

**Platform:** Zoom | Teams | Google Meet
**Meeting Link:** [URL]
**Meeting ID:** [ID]
**Password:** [Password]
**Dial-in Number:** [Phone number]

**Technical Tips:**
- Join 5 minutes early to test audio/video
- Mute when not speaking
- Use chat for questions/comments
`,

'timesheet': `# Timesheet - Week of ${new Date().toLocaleDateString()}

**Employee:** [Your Name]
**Employee ID:** [ID Number]
**Department:** [Department Name]
**Manager:** [Manager Name]
**Period:** [Start Date] - [End Date]

---

## Weekly Summary

| Day | Hours Worked | Regular | Overtime | Total |
|-----|--------------|---------|----------|-------|
| Monday | [Hours] | [Hours] | [Hours] | [Hours] |
| Tuesday | [Hours] | [Hours] | [Hours] | [Hours] |
| Wednesday | [Hours] | [Hours] | [Hours] | [Hours] |
| Thursday | [Hours] | [Hours] | [Hours] | [Hours] |
| Friday | [Hours] | [Hours] | [Hours] | [Hours] |
| Saturday | [Hours] | [Hours] | [Hours] | [Hours] |
| Sunday | [Hours] | [Hours] | [Hours] | [Hours] |
| **Total** | **[Hours]** | **[Hours]** | **[Hours]** | **[Hours]** |

**Regular Hours:** [X] hours @ $[Rate]/hr = $[Amount]
**Overtime Hours:** [X] hours @ $[Rate]/hr = $[Amount]
**Total Compensation:** $[Amount]

---

## Detailed Time Log

### Monday, [Date]

| Start Time | End Time | Duration | Project/Task | Client/Code | Billable |
|------------|----------|----------|--------------|-------------|----------|
| 9:00 AM | 11:00 AM | 2.0h | [Project name] | [Client/Code] | ✅ Yes |
| 11:00 AM | 12:00 PM | 1.0h | [Task] | [Code] | ✅ Yes |
| 12:00 PM | 1:00 PM | 1.0h | Lunch | - | ❌ No |
| 1:00 PM | 3:30 PM | 2.5h | [Project name] | [Client/Code] | ✅ Yes |
| 3:30 PM | 5:00 PM | 1.5h | [Task] | [Code] | ✅ Yes |

**Daily Total:** 8.0 hours (7.0 billable, 1.0 non-billable)

**Notes:** [Any relevant notes about the day's work]

---

### Tuesday, [Date]

| Start Time | End Time | Duration | Project/Task | Client/Code | Billable |
|------------|----------|----------|--------------|-------------|----------|
| [Time] | [Time] | [Hours] | [Project] | [Code] | ✅/❌ |
| [Time] | [Time] | [Hours] | [Project] | [Code] | ✅/❌ |
| 12:00 PM | 1:00 PM | 1.0h | Lunch | - | ❌ No |
| [Time] | [Time] | [Hours] | [Project] | [Code] | ✅/❌ |

**Daily Total:** [Hours] hours ([X] billable, [X] non-billable)

**Notes:**

---

### Wednesday, [Date]

[Same structure]

---

### Thursday, [Date]

[Same structure]

---

### Friday, [Date]

[Same structure]

---

### Saturday, [Date]

[Same structure if worked]

---

### Sunday, [Date]

[Same structure if worked]

---

## Project Time Summary

| Project/Client | Hours | Billable Rate | Amount | Status |
|----------------|-------|---------------|--------|--------|
| [Project 1] | [Hours] | $[Rate]/hr | $[Amount] | 🟢 Approved |
| [Project 2] | [Hours] | $[Rate]/hr | $[Amount] | 🟡 Pending |
| [Project 3] | [Hours] | $[Rate]/hr | $[Amount] | 🟡 Pending |
| [Internal/Admin] | [Hours] | Non-billable | - | - |
| **Total** | **[Hours]** | | **$[Amount]** | |

---

## Expenses (if applicable)

| Date | Description | Category | Amount | Receipt |
|------|-------------|----------|--------|---------|
| [Date] | [Travel/meal/etc.] | [Category] | $[Amount] | ✅ Attached |
| [Date] | [Description] | [Category] | $[Amount] | ✅ Attached |
| | | **Total Expenses** | **$[Amount]** | |

---

## Leave/Time Off

| Date | Type | Hours | Approved |
|------|------|-------|----------|
| [Date] | Vacation | [Hours] | ✅ Yes |
| [Date] | Sick Leave | [Hours] | ✅ Yes |

---

## Approvals

**Employee Signature:** _____________________  **Date:** ${new Date().toLocaleDateString()}

I certify that the hours reported are accurate and true.

**Manager Signature:** _____________________  **Date:** ___________

Approved for payment.

---

## Notes & Comments

[Any additional notes about the week's work, accomplishments, or issues]

---

**Submission Date:** ${new Date().toLocaleDateString()}
**Status:** 🟡 Pending Review | 🟢 Approved | 🔴 Revisions Needed

**Questions?** Contact HR at [hr@company.com] or [Phone]
`,

'memo': `# MEMORANDUM

**TO:** [Recipient(s)]
**FROM:** [Your Name], [Your Title]
**DATE:** ${new Date().toLocaleDateString()}
**RE:** [Subject Line - Clear and Concise]

**CC:** [Names of people receiving copies]

---

## Purpose

[1-2 sentence summary of why you're writing this memo and what action you want the reader to take]

---

## Background

[Provide context and background information. Explain the situation, issue, or topic that prompted this memo. Keep it brief but informative.]

[Include relevant history, previous discussions, or related events that help the reader understand the context.]

---

## Key Points

### Point 1: [Heading]

[Detailed explanation of the first main point. Include relevant facts, data, or analysis.]

**Key Takeaway:** [What the reader should remember about this point]

### Point 2: [Heading]

[Detailed explanation of the second main point.]

**Key Takeaway:** [Summary]

### Point 3: [Heading]

[Detailed explanation of third point.]

**Key Takeaway:** [Summary]

---

## Analysis/Discussion

[Provide detailed analysis, arguments, or discussion of the topic. This is where you make your case or present your recommendations.]

**Considerations:**
- [Factor 1 to consider]
- [Factor 2 to consider]
- [Factor 3 to consider]

**Implications:**
- [Implication 1]
- [Implication 2]

---

## Recommendations

Based on the above analysis, I recommend the following:

1. **[Recommendation 1]**
   - Rationale: [Why this makes sense]
   - Timeline: [When this should happen]
   - Owner: [Who should do it]

2. **[Recommendation 2]**
   - Rationale: [Why]
   - Timeline: [When]
   - Owner: [Who]

3. **[Recommendation 3]**
   - Rationale: [Why]
   - Timeline: [When]
   - Owner: [Who]

---

## Action Items

| Action | Responsible Party | Deadline | Priority |
|--------|------------------|----------|----------|
| [Action 1] | [Name/Department] | [Date] | 🔴 High |
| [Action 2] | [Name/Department] | [Date] | 🟡 Medium |
| [Action 3] | [Name/Department] | [Date] | 🟢 Low |

---

## Next Steps

[Outline what will happen next, who needs to do what, and by when]

- **Immediate:** [What happens now]
- **Short-term (1-2 weeks):** [Next steps]
- **Long-term (1+ months):** [Future actions]

---

## Timeline

| Milestone | Date | Status |
|-----------|------|--------|
| [Milestone 1] | [Date] | 🟡 In Progress |
| [Milestone 2] | [Date] | 📝 Planned |
| [Milestone 3] | [Date] | 📝 Planned |

---

## Budget/Resources (if applicable)

**Estimated Cost:** $[Amount]

**Resources Needed:**
- [Resource 1]
- [Resource 2]
- [Resource 3]

---

## Attachments

- [Attachment 1 name]
- [Attachment 2 name]
- [Supporting data/analysis]

---

## Questions or Concerns

Please direct any questions or concerns to [Your Name] at [email@company.com] or ext. [extension] by [date if applicable].

I am available to discuss this further at your convenience.

---

**Distribution List:**
- [Name 1], [Title]
- [Name 2], [Title]
- [Name 3], [Title]

---

## Tips for Writing Effective Memos

**Be Clear and Concise:**
- State your purpose immediately
- Use headers to organize information
- Keep paragraphs short
- Use bullet points for lists

**Be Professional:**
- Use formal business language
- Avoid jargon unless your audience understands it
- Proofread carefully
- Keep tone appropriate to the situation

**Be Actionable:**
- Include specific recommendations
- Assign clear action items
- Set deadlines
- Identify responsible parties
`,

'contract': `# SERVICE AGREEMENT

**Agreement Date:** ${new Date().toLocaleDateString()}
**Agreement Number:** [Contract-XXX]

---

## Parties

**SERVICE PROVIDER:**
[Your Company Name]
[Address]
[City, State ZIP]
[Email]
[Phone]

**CLIENT:**
[Client Company Name]
[Address]
[City, State ZIP]
[Email]
[Phone]

---

## 1. Scope of Services

The Service Provider agrees to provide the following services to the Client:

### Services Included:

1. **[Service Category 1]**
   - [Specific deliverable 1]
   - [Specific deliverable 2]
   - [Specific deliverable 3]

2. **[Service Category 2]**
   - [Specific deliverable 1]
   - [Specific deliverable 2]

3. **[Service Category 3]**
   - [Specific deliverable 1]
   - [Specific deliverable 2]

### Services NOT Included:

- [Exclusion 1]
- [Exclusion 2]
- [Exclusion 3]

---

## 2. Term and Termination

**Effective Date:** [Start Date]
**Term:** [Duration] OR Ongoing until terminated

### Termination:

- Either party may terminate this agreement with [X] days written notice
- Immediate termination is permitted in case of material breach
- Upon termination, Client shall pay for all services rendered up to termination date

---

## 3. Compensation and Payment Terms

### Fees:

**Service Fee:** $[Amount] per [hour/project/month]

| Service | Rate/Fee | Frequency |
|---------|----------|-----------|
| [Service 1] | $[Amount] | [Per hour/project/month] |
| [Service 2] | $[Amount] | [Per hour/project/month] |
| [Service 3] | $[Amount] | [Per hour/project/month] |

**Total Project Fee:** $[Amount] (if fixed price)

**Estimated Hours:** [X] hours @ $[Rate]/hour = $[Estimated total] (if hourly)

### Payment Schedule:

- [X]% deposit upon signing: $[Amount]
- [X]% upon [milestone]: $[Amount]
- [X]% upon completion: $[Amount]

**OR**

- Monthly retainer of $[Amount] due on the [X]th of each month
- Additional hours billed at $[Rate]/hour

### Payment Terms:

- Invoices due within [X] days of receipt
- Accepted payment methods: [Bank transfer, check, credit card, PayPal]
- Late payments subject to [X]% monthly interest charge
- Services may be suspended for accounts past [X] days overdue

---

## 4. Deliverables and Timeline

| Deliverable | Description | Due Date | Status |
|-------------|-------------|----------|--------|
| [Deliverable 1] | [Description] | [Date] | 📝 Pending |
| [Deliverable 2] | [Description] | [Date] | 📝 Pending |
| [Deliverable 3] | [Description] | [Date] | 📝 Pending |

**Project Completion Date:** [Date]

---

## 5. Client Responsibilities

The Client agrees to:

- Provide necessary information, materials, and access in a timely manner
- Provide feedback and approvals within [X] business days
- Designate [Name] as primary point of contact
- [Other specific responsibilities]

**Client-Provided Materials:**
- [Material/access 1]
- [Material/access 2]

---

## 6. Intellectual Property

### Ownership:

- **Work Product:** Upon full payment, all deliverables become property of Client
- **Pre-existing Materials:** Service Provider retains rights to pre-existing materials
- **Third-Party Materials:** Licensed separately as needed

### License Grant:

Service Provider grants Client a [exclusive/non-exclusive], [perpetual/limited-term], [worldwide/limited territory] license to use the deliverables.

---

## 7. Confidentiality

Both parties agree to:

- Keep confidential information private and secure
- Use confidential information only for purposes of this agreement
- Return or destroy confidential information upon request or termination

**Confidential Information includes:**
- Business plans and strategies
- Financial information
- Customer data
- Proprietary methods and processes
- [Other specific items]

---

## 8. Warranties and Representations

### Service Provider Warrants:

- Services will be performed in a professional and workmanlike manner
- Deliverables will be free from defects in materials and workmanship
- Work will not infringe on third-party intellectual property rights

### Warranty Period:

[X] days from delivery for [specific warranties]

### Remedy:

Service Provider will re-perform or correct defective work at no additional charge

---

## 9. Limitation of Liability

- Service Provider's total liability shall not exceed the total fees paid under this agreement
- Neither party shall be liable for indirect, incidental, or consequential damages
- [Other specific limitations]

---

## 10. Indemnification

Each party agrees to indemnify and hold harmless the other party from claims arising from:

- Breach of this agreement
- Negligence or willful misconduct
- Infringement of intellectual property rights

---

## 11. Changes and Amendments

### Change Requests:

- All changes must be requested in writing
- Service Provider will provide estimate for time and cost
- Changes require written approval from both parties
- Additional fees may apply for scope changes

---

## 12. Independent Contractor

Service Provider is an independent contractor, not an employee. Service Provider is responsible for:

- All taxes and withholdings
- Own insurance and benefits
- Own equipment and supplies

---

## 13. General Provisions

### Entire Agreement:

This agreement constitutes the entire understanding between parties and supersedes all prior agreements.

### Governing Law:

This agreement shall be governed by the laws of [State/Country].

### Dispute Resolution:

Disputes shall be resolved through [mediation/arbitration] before pursuing litigation.

### Force Majeure:

Neither party liable for delays due to circumstances beyond reasonable control.

### Assignment:

Neither party may assign this agreement without written consent of the other party.

### Notices:

All notices shall be in writing and delivered to addresses listed above.

### Severability:

If any provision is found invalid, the remainder of the agreement remains in effect.

---

## Signatures

### Service Provider:

**Signature:** _____________________

**Printed Name:** [Your Name]

**Title:** [Your Title]

**Date:** ${new Date().toLocaleDateString()}

---

### Client:

**Signature:** _____________________

**Printed Name:** [Client Name]

**Title:** [Client Title]

**Date:** _____________________

---

## Exhibits (if applicable)

- **Exhibit A:** Detailed Project Scope
- **Exhibit B:** Technical Specifications
- **Exhibit C:** Payment Schedule

---

**DISCLAIMER:** This is a template for informational purposes only and does not constitute legal advice. Consult with a qualified attorney before using this agreement.
`};