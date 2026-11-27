---
title: "Alignment"
number: "01"
order: 1
shape: sun
showOnHome: true
summary: "A unified persona framework for Cloudera's design teams, extended with AI-assisted research synthesis."
role: "Manager, Project Owner (Research synthesis, framework design, system implementation)"
timeline: "2025 · 6 Months"
overview: |
  The Unified Persona Framework project emerged from a critical need across Cloudera's design organization. As our product portfolio expanded, each team had developed their own user personas in isolation, creating inconsistencies that hindered cross-product experiences and slowed design decision-making.
  
  Working with multiple design teams, I recognized that our fragmented approach to user understanding was creating friction in our workflows and limiting our ability to deliver cohesive experiences across our data platform. What started as an audit of existing personas evolved into a comprehensive framework that would standardize how we understand and design for our users across all products.
  
  This project represents both a foundational UX initiative and an operational transformation - establishing the systems and processes needed to maintain consistent user-centered design practices as our organization scales.
  
  This project was also an extension of a process I had been developing which I cover in [this blogpsot.](/blog-1/level-up-your-design-workflow-how-ai-can-give-you-back-time)
metrics: []
draft: false
legacyUrl: "/augment-1"
---

## Discovery and initial insight

The project began with a comprehensive audit of our existing persona landscape. What I discovered was more fragmented than expected - each product team had developed personas independently, resulting in overlapping user types with different names, conflicting behavioral assumptions, and gaps in our understanding of cross-product user journeys.

Through stakeholder interviews with designers, product managers, and researchers across teams, I identified several key pain points:

1.  **Inconsistent User Understanding** - Teams were making different assumptions about the same user types
    
2.  **Duplicated Effort** - Multiple teams researching similar user segments independently
    
3.  **Cross-Product Friction** - Users experienced jarring transitions between products due to misaligned design assumptions
    
4.  **Decision Paralysis** - Designers spending excessive time trying to understand which personas to design for
    

I also saw an opportunity to leverage AI tools to augment our existing research rather than starting from scratch. This would allow us to build on our substantial existing knowledge while filling gaps more efficiently.

Based on these insights, I established three core design principles for the framework:

1.  **Universal Yet Flexible** - Core personas that work across products while allowing for product-specific nuances
    
2.  **Research-Grounded** - Built on existing validated research, augmented strategically with AI insights
    
3.  **Operationally Sustainable** - Systems and processes that maintain accuracy and relevance over time

![](/images/work/alignment/screenshot-2025-09-30-at-1.54.14-pm.png)

Initial planning required a development of a robust requirement document for the designers to allow them to grasp the scope and series of deliverables.

## Building and evaluating

The framework development followed a phased approach that balanced thoroughness with practical implementation needs. I started by synthesizing our existing research archive, identifying patterns and gaps across our user base.

**Phase 1: Research Foundation** Working with our research team, I compiled and analyzed existing persona work, user interviews, and behavioral data. This revealed that while our individual personas varied, underlying user motivations and goals showed remarkable consistency. I used AI tools like Claude and Gemini to help identify these patterns and suggest areas where our understanding needed strengthening.

**Phase 2: Framework Architecture** I designed a persona structure that distinguished between universal attributes (consistent across all products) and contextual attributes (varying by product or use case). This hybrid approach meant teams could rely on core user understanding while customizing for their specific needs.

Each persona included standardized elements: demographics, technical proficiency, primary goals, pain points, behavioral patterns, and product usage contexts. Critically, I also mapped out three key user journeys per persona, with the onboarding journey as a required baseline for all products.

**Phase 3: Validation and Refinement** I facilitated workshops with each product team to validate the draft personas against their specific user knowledge. This collaborative approach was essential - teams needed to feel ownership over the final framework rather than having it imposed. The feedback led to several important refinements, particularly around technical proficiency scales and cross-product journey mapping.

One unexpected insight emerged during validation: teams were most excited about the journey maps that connected personas to actual workflows across products. This reinforced that our users don't think in product silos, and neither should our design process.

![](/images/work/alignment/screenshot-2025-09-30-at-1.55.28-pm.png)
![](/images/work/alignment/screenshot-2025-09-30-at-1.57.06-pm.png)

**First Image** — Gathering existing resources along with new data from freshly conducted research to then develop an affinity map to align the personas into a more curated consolidated set that would apply to all journeys.

Second Image - Developing and understanding cross -cutting persona journeys and developing new insights to further refine the personas

## AI Enablement and expansion

TWith the core framework validated and adopted, I expanded the project to address two critical areas: streamlining our complex onboarding processes and democratizing persona access across the organization.

**Unified Service Setup Journey** Customer feedback consistently highlighted onboarding complexity as a major pain point across our product portfolio. Using our new unified personas as a lens, I analyzed existing setup processes to identify common friction points and opportunities for simplification.

The persona framework proved invaluable here - it revealed that while our products served different use cases, our users' fundamental onboarding needs were remarkably consistent. Data analysts, administrators, and developers all shared similar frustrations around account setup, permissions configuration, and initial service connections.

I designed a streamlined setup journey that adapts based on persona characteristics while maintaining a consistent flow across all services. The prototype demonstrated a 60% reduction in setup steps for new users, with persona-specific guidance that appeared contextually throughout the process.

**Persona Agent Development** One of the most innovative aspects of this project was developing a NotebookLM-powered Persona Agent. This addressed a key challenge: how do we make persona insights accessible to non-design team members who need user understanding for their daily work?

I compiled all finalized persona documentation, research findings, and journey maps into a structured format optimized for AI interaction. The resulting agent allows product managers, engineers, and stakeholders to ask natural language questions about our users and receive accurate, research-backed responses.

Early testing showed impressive results - stakeholders could get instant answers to questions like "What are the main pain points for data analysts during their first week?" or "How do administrators typically approach security configuration?" This democratization of persona insights has begun shifting our entire product organization toward more user-centered decision making.

![](/images/work/alignment/screenshot-2025-09-30-at-1.59.42-pm.png)

The team developed an internal notebook using all the refined and aggregated data. This was then served to the company to allow multiple users access to gain insights on specific personas but also on cross cutting insights across personas.

## THE ROAD AHEAD

The framework implementation is ongoing, with early adoption showing promising results. Teams report faster design decision-making and more consistent cross-product experiences. However, the real test will be long-term adoption and maintenance.

**Immediate Next Steps:**

-   Complete rollout to all design teams with comprehensive training materials
    
-   Integrate persona considerations into our design system documentation
    
-   Establish governance processes for regular updates and validation
    

**Future Opportunities:** I'm exploring the further development of our NotebookLM agent that could provide instant answers to persona-related questions during design sessions. This could further reduce the friction of applying persona insights to day-to-day design decisions.

The framework also positions us well for future cross-product initiatives. As we continue expanding our platform approach, having unified user understanding will be critical for delivering seamless experiences across our entire product ecosystem.

**Success Metrics:**

-   Reduction in time spent on persona-related decisions during design reviews - At launch team survey indicated that this was the biggest impact of this work
    
-   Increased cross-product user flow completion rates - Worked with our data analytics team to match up journeys developed with completion rates
    
-   Higher design team satisfaction with user research accessibility
    

This project demonstrates how operational UX work - the systems and frameworks that support great design - can be just as impactful as individual product features. By investing in our foundational understanding of users, we're positioning every future design decision to be more informed and user-centered.

![](/images/work/alignment/screenshot-2025-09-30-at-1.57.25-pm.png)

Delivery of a usable persona library that teams could easily slot into their slide decks during planning as well as delivering the notebook and a design system integration of the library meant that the teams across the organization now had a good foundation to build upon.
