const mediaItems = {
  "overview": {
    "title": "Your Curiosity Is a Starting Point",
    "scenes": [
      [
        "Start with curiosity",
        "Welcome to the Project Launch Lab right here at the Open World Learning Lab. I am so incredibly thrilled you're joining us. Let's jump right into this brand new self-directed journey of yours. So, tell me, have you ever had a truly brilliant idea, but then immediately wondered, \"Wait, what do I actually do first?\" Right? Maybe it's something totally new you want to create, a skill you're dying to learn, a deep question you want to investigate, or honestly just something in your community that could work a little better. We've all been there."
      ],
      [
        "The project journey",
        "Let's look at the project journey pathway. Now, I want to reassure you right out of the gate here. You absolutely do not need to arrive with a finished, polished idea. No way. You are simply in phase two of a much longer journey. Think of this explainer and this entire course as just your launching pad. We're here to help you develop a clear direction, piece together a solid plan, and get that vital first experience under your belt. That way, you can keep building, testing, and refining far beyond this lab."
      ],
      [
        "On-screen pathway",
        "The diagram shows three phases. Before the Lab, start with curiosity and possibilities. During the Lab, develop a direction, make a plan, and gain first experience. Beyond the Lab, keep investigating and refining."
      ],
      [
        "Module 1: Discover & Define",
        "Discover and Define. To start narrowing down all those initial swirling possibilities into one focused path, we're going to evaluate your ideas through three really practical lenses. First up is relevance. Basically, why does this actually matter to you? Next is feasibility. What can you realistically kick off right now? And finally, scope. How do we make that very first version actually manageable instead of overwhelming? So, the absolutely crucial point here is making an intentional decision. You're not hunting for some magical perfect answer. You'll just explain the direction you chose along with a meaningful trade-off you made to get there inside a quick Project Direction Brief. Super straightforward."
      ],
      [
        "Module 2: Plan & Launch",
        "Next up, Module Two, Plan and Launch. This is where the magic happens and your chosen direction transforms into actionable reality. We're going to turn it into a workable plan. With some guided practice and direct facilitator feedback, you'll map out your milestones, resources, and everyday constraints. All of this prepares you to take a safe, highly informative first action."
      ],
      [
        "Evidence and the Launch Portfolio",
        "And that leads into building your Launch Portfolio. You know, stepping out into the real world completely normalizes the authentic learning process. If you can safely attempt your first action, that is fantastic. Just record what you actually observe. But hey, if a genuine obstacle pops up and prevents it, just explain that barrier honestly. Both a safe attempt and a genuine barrier are completely valid, incredibly informative outcomes. It is all learning. Your Launch Portfolio is what brings all of this together. Think of it as a thoughtful, organized record of your purpose, your planning, your real world evidence, and any feedback you got. Plus, it includes your justified next decision. Something you can seamlessly carry right into the next stage of your project."
      ],
      [
        "Make your next move",
        "Finally, make your next move. Ultimately, you do not need expensive equipment, a flawless idea, or some guaranteed successful outcome to be here. Just start with something you truly care about and take a step you can learn from. So, what will your very first discovery be? Start with curiosity. Leave with a next move."
      ]
    ]
  },
  "direction": {
    "title": "Three Lenses, One Decision",
    "scenes": [
      [
        "Jordan’s school guide",
        "Welcome to Module One of Project Launch Lab. Let's dive straight into evaluating project directions using a fictional student, Jordan. She wants to use her awesome illustration skills to help new students navigate their way around school. So, she's facing a choice. She could design a massive comprehensive whole school guide. Or she could create just a single page focused on one really hard to find room. To figure out the best path, we're going to apply three lenses."
      ],
      [
        "Relevance",
        "First up is relevance. Interestingly, both directions are highly relevant here. They both help new students and they perfectly match Jordan's interests."
      ],
      [
        "Feasibility",
        "Next, we look at feasibility, which grounds the project in reality. It asks the tough question, what can she realistically start today given her current constraints on time, materials, and permission? Well, unlike the huge amount of coordination you'd need for an entire school map, that single page guide is highly feasible. She literally just needs a paper sketch and some quick feedback from a trusted adult to get rolling."
      ],
      [
        "Scope",
        "Our third lens is scope. This is all about focus and boundaries. Let's be honest, covering the entire school might simply be way too broad for an initial step. But narrowing her scope down to just a single room, that provides a really clear, completely manageable boundary."
      ],
      [
        "Jordan’s decision and trade-off",
        "By applying all three lenses, Jordan thoughtfully chooses the one room guide. She is making an explicit trade-off here, postponing that wider coverage of the school to gain a first draft she can actually test and learn from right away."
      ],
      [
        "Apply the lenses",
        "Now, it's your turn to apply these lenses to your own ideas. If you compare two project directions you're considering, what would you give up for now? And what would you gain? A smaller first step is not a smaller ambition. It's just a focused, thoughtful way to launch your idea."
      ]
    ]
  },
  "firstmove": {
    "title": "An Informative First Move",
    "scenes": [
      [
        "Introduction",
        "Welcome back to Project Launch Lab. Today we're diving right into how to define a truly informative first move for your project. Let's get started."
      ],
      [
        "Maya’s school garden",
        "Meet Maya and her project. So Maya really wants to build a school garden, right? But she's dealing with some very real constraints. Before she goes out and makes any physical changes to the school grounds, we have to ask, what exactly can she learn without committing to a plan she doesn't even have approval for yet?"
      ],
      [
        "Milestones and permission",
        "Put the plan in order. To make sure she stays completely within safe boundaries, Maya logically sequences her milestones. First up, she'll ask a staff sponsor for permission. Only if she gets that green light, she'll sketch the site. And then she'll review that sketch with them to decide what her next move should actually be."
      ],
      [
        "Real constraints and barriers",
        "Next up, part three, working within real constraints. You'll notice this bounded first action doesn't actually cost a dime, nor does it require planting a single seed. If her plan gets approved, boom, she safely gathers her data. But hey, what if her access is blocked? Well, documenting that genuine barrier is actually incredibly valuable evidence for figuring out her next step."
      ],
      [
        "The limits of evidence",
        "The limits of evidence. Here, we really need to separate our initial predictions from our actual observations. Let's say she takes a single note about afternoon sunlight. That might suggest a spot has potential, sure, but it absolutely cannot prove a garden will thrive there across an entire season. You always have to recognize the limits of your evidence."
      ],
      [
        "Learn, revise, and continue",
        "And finally, part five, learn, revise, and continue. Remember, a first move is simply a bounded opportunity to learn. It's about testing the waters safely."
      ],
      [
        "Apply it to your project",
        "So, for your own project, I want you to think about this. What is one safe, concrete first action you can take right now? What could it teach you? And just as importantly, what would it not prove? Take a moment to figure that out. And I'll see you next time."
      ]
    ]
  }
} as const;

export function CourseMedia({ item, review = false }: { item: keyof typeof mediaItems; review?: boolean }) {
  const media = mediaItems[item];
  return <section className="course-how instructional-media" aria-label={media.title}>
    <div className="instructional-media-heading"><p className="eyebrow">Watch or read</p><p className="instructional-media-title"><strong>{media.title}</strong></p></div>
    {item === "overview" && <p>Notice how a question becomes a project direction, and how a first action can help you decide what to do next. Read the transcript as an alternative to watching.</p>}
    {item === "firstmove" && <p>Notice how Maya&apos;s purpose shapes her milestones, what she can do safely, and what her intended evidence could and could not show. Read the transcript as an alternative to watching.</p>}
    {item === "direction" && <p>Watch Jordan compare two school-guide ideas using relevance, feasibility and scope. Notice what she gains and what she postpones by choosing a smaller first version. In the interactive lesson that follows, apply the same lenses to Tessa’s drawing project. You can use the transcript instead of the video.</p>}
    <div className="instructional-video-frame"><video controls playsInline preload="metadata" aria-label={media.title} style={{ width: "100%", maxWidth: "50rem" }}>
      <source src={`${review ? "/review-materials" : "/media"}/${item}.mp4`} type="video/mp4" />
      <track default kind="captions" src={`${review ? "/review-materials" : "/media"}/${item}.vtt`} srcLang="en" label="English" />
      Read the transcript below for the complete lesson.
    </video></div>
    <details className="instructional-transcript">
      <summary>Read the transcript</summary>
      {media.scenes.map(([heading, text]) => <p key={heading}><strong>{heading}.</strong> {text}</p>)}
    </details>
  </section>;
}
