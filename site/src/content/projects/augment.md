---
title: "Augment"
number: "02"
order: 2
shape: halftone
showOnHome: true
summary: "Designing an AI SQL assistant inside HUE, Cloudera's open-source SQL editor."
role: "Lead UX Designer (research, interaction design, visual design)"
timeline: "2023-2024 · 6 Months"
overview: |
  The HUE project is part of Cloudera’s open source initiatives that work on providing a comprehensive SQL editor and assistant for use with external databases and warehouses. It is a supplementary product internally as it assists with providing the functionality needed for our Data Analyst personas who typically work off of our internal warehouses and stores
  
  With the advent of AI-assisted experiences, Cloudera began to investigate and understand how we would augment and ease existing user workflows through the use of AI-enabled features. One of the initiatives highlighted was the promotion and further development of an internal SQL assistant tool that would function as a companion to HUE.
  
  What follows is how we began to tackle the design and integration of this new type of experience into one of our existing services as well as began to obtain valuable insights and learnings along the way, some of which also are further explored in this [blog entry.](/blog-1)
  
  **Related links:** [HUE SQL Editor](https://gethue.com/)
metrics: []
draft: false
legacyUrl: "/augment"
---

## Discovery and initial insight

One of the key elements at the start of this experience that needed to be in place was a more robust understanding of the user workflows. Though it would be impossible to consolidate the many ways users interacted with the editor, we took it upon ourselves to carry out an overall heuristic evaluation of the user’s current workflow. Recruiting multiple existing users we went through an evaluation of what they encountered using a combination of observational studies and direct one-on-one interviews.

Simulatenously we began exploring and comparing models. The two investigations would feed into each other as learnings from each informed questions in the other. In this way, we began to converge closer and closer to a workflow-model pairing that would enhance the existing experience

Evaluating the models is a secondary step as well. We would need to not only feed these new models existing user data but also evaluate overall accuracy, time to serve and frequency of hallucinations along with other more technical metrics. Getting this tuning element right would be key to ensuring that this feature would land with the intended impact

We capped off our discovery by establishing a key set of design goals for our model based on our learnings as well as the limitations of the model experience itself. These would include:

1.  **Non-Intrusive** - The assistant would be an augment to the workflow and would allow the users to operate quickly without friction to their workflow
    
2.  **Insightful** - The model would generate content that the user would consider of value and would move them along their own journey be it initial learning or further advancement in their understanding
    
3.  **Respectful** - The model would be as accurate as possible while also maintaining a sense of social responsibility, minimizing problematic results to almost zero and ensuring that it remained accessible and inclusive.

![An image  showing the contextual navigation concept built out for the new SQL Assistant experience](/images/work/augment/08-project-1-ben-sql-worksheet-1-transform-button-selected-1.png)

After our initial investigation and exploration into user workflows, we selected a subset of tasks that we thought would be a good proving ground for the enhancing nature of our SQL assistant. These were prioritized based on user feedback as to the most commonly needed uses of an assistant of this nature.

## Building and evaluating

As a team, we worked on putting together a first-cut proof of concept(POC). The value of this would be to act as a testing ground for enhanced SQL editor experience. **Based on initial user insight** we developed a set of key tasks that the users we had interviewed had indicated would be of most value to them. For the sake of the POC we picked a subset of these to conduct our initial evaluation: **Explain and Generate**.

The team proceeded to build out a simplified experience, with me exploring several elements of how the users would now begin to interact with this experience and derive further value from it in a non-obtrusive manner. One of the interesting findings that I made **evaluating comparable experiences and competitor experiences** as well as established patterns for assistants like this had already existed for some time )Hello, Clippy =)). The key difference here was treading the balance between making something that felt too familiar with something that was to be used within an enterprise setting.

I examined elements of the assistant which included the tone of the assistant, follow-up actions, the need possibly for basic conversational paths as well as accessibility and inclusivity. **Building out a user journey following each of the three task-assists** we had identified helped give structure to this and provided a good path along which to develop these.

After vetting a few rounds of wireframe concepts with some of our more high-profile users and some external users through the UserTesting website, we began to hone in on a finalized POC concept. This would then be built out by the development team with the hopes of launching it to a subset of high-value users who would act as our beta testers.

This group was evaluated over a month with usage metrics collected both from in-page analytics as well as anecdotal feedback from weekly calls with the teams. This insight was highly useful in further refining our concept and gave rise to some key changes we needed to make, the **largest of which was the introduction of a more contextual way to invoke our assistant as well as the need to tone back on the “personality” of the assistant.** Users wanted to simply highlight lines of their code and get insights on it in a “direct and easy to understand” fashion.

In addition to this several of ours began to ask for two new task-assists more prominently, these would include the ability to easily have their errors fixed for them as well as ways in which to optimize their code. These items were added as key priorities for our next cut of this piece of work.

The last part of our evaluation looked at our goal of creating a “respectful” experience. We **evaluated instances of hallucination in the model, error rates as well as difficulty in users being able to functionally use the experience.** Several users indicated that they wanted easier access to keyboard shortcuts for these functions as well as possibly the ability to issue commands to execute the assistant within the web UI. These would all be taken into deep consideration in the follow-up round of work.

![](/images/work/augment/08-project-1-ben-sql-worksheet-1-transform-button-selected.png)
![](/images/work/augment/08-project-1-ben-sql-worksheet-1-transform-button-selected-3.png)

We explored multiple interaction options for the assistant. For our initial Proof of Concept, we landed on the ability to make the assistant as contextual as possible. Users could easily highlight lines of code and the menu would activate allowing them to select what it is they would need the assistant to do.

## THE ROAD AHEAD

As we continue to work towards the next iteration of the assistant we have a larger scope to tackle. Apart from the numerous additional contextual assists the users have asked for, **users were also asking for quicker, more accurate responses.**

Further to this several other users also indicated **hesitation in using tools such as this due to their overall fear of AI enablement in their workflow and overall life.** This hesitation meant that they would not make full use of this fear perhaps due to overall general perception and indicated the need for us to do a better job of onboarding these users by providing them with innocuous examples and demonstratable enhancements to their workflow that didn’t always require them to launch the assistant. Demonstrating value in this way could potentially be a way to win them over.

We also **identified additional opportunities** to grow our existing users as some of the anecdotal feedback indicated that we had helped users progress their understanding of how to code in SQL. We planned to take journeys like this more directly and guide users through a series of gamified uses of the assistant.

![](/images/work/augment/08-project-1-ben-sql-worksheet-1-transform-button-selected.png)
![An image showing the new optimize workflow for users to be able to easily enhance their code](/images/work/augment/08-project-1-ben-sql-worksheet-1-transform-button-selected-4.png)

User insight drove several future enhancements including the ability to easily access the assistant using quick access buttons as well as a contextual menu and in-editor code commands. We also introduced the new Optimization feature based on user request.
