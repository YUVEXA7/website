import choosingCareerDomainImage from '../assets/blog/choosing-a-career-domain.webp'
import ragExplainedImage from '../assets/blog/rag-explained.webp'
import aiEngineeringImage from '../assets/blog/ai-engineering-beyond-tools.webp'
import dashboardsToDecisionsImage from '../assets/blog/dashboards-to-decisions.webp'
import socVsVaptImage from '../assets/blog/soc-vs-vapt.webp'
import aiDigitalMarketingImage from '../assets/blog/ai-digital-marketing.webp'
import embeddedCToRtosImage from '../assets/blog/embedded-c-to-rtos.webp'

// Journal articles are written around the six career domains in the Yuvexa
// catalog. Read times are estimated from the actual article copy below.
const posts = [
  {
    slug: 'choosing-a-career-domain',
    category: 'Career',
    kind: 'Career guide',
    title: 'How to choose a career domain before you commit',
    excerpt:
      'A practical way to compare fields by the work you want to do, the proof you can build, and the roles you are aiming for.',
    image: choosingCareerDomainImage,
    imageAlt:
      'A team gathered around a table with laptops and sticky notes during a planning session',
    body: [
      {
        type: 'lead',
        text: 'Choosing a career path can feel like a single, high-stakes decision. It is more useful to treat it as a short experiment: understand what the day-to-day work looks like, try a small project, and compare what holds your attention with the roles you want to grow into.',
      },
      {
        type: 'p',
        text: 'Yuvexa’s catalog is organized into six specialized career domains. Each one lists the topics to learn, the practical work to try, and the potential roles it can point toward. That structure gives you a simple way to compare your options before you commit.',
      },
      {
        type: 'h2',
        text: 'Start with the work, not the title',
      },
      {
        type: 'p',
        text: 'Job titles can overlap more than they seem. Look at the tools, tasks, and outcomes behind a role. Generative AI & LLM Engineering focuses on large language models, retrieval, APIs, chatbots, vector databases, and evaluation. AI Engineering adds Python, model integration, backend development, application architecture, and deployment. The titles sound close, but the work has a different center of gravity.',
      },
      {
        type: 'h2',
        text: 'Ask six practical questions',
      },
      {
        type: 'ul',
        items: [
          'What problems do I want to work on? Data, security, marketing, software, or physical devices?',
          'Which tools am I curious to spend time with? Think SQL and Power BI, Linux and security tools, embedded C and microcontrollers, or AI APIs and Python.',
          'What kind of proof can I build? A dashboard, a working prototype, a security assessment, a campaign plan, or a hardware demo can each show skill in a different way.',
          'How do I like to work? Analysts study patterns, engineers build systems, marketers test messages, and embedded engineers work across hardware and software.',
          'What foundation am I willing to practise consistently? Every domain has core topics that reward steady repetition.',
          'Which roles would I like to learn more about? Pick two or three from the catalog and read what the work involves.',
        ],
      },
      {
        type: 'h2',
        text: 'Compare the building blocks',
      },
      {
        type: 'p',
        text: 'Look at what each domain teaches beyond the label. Data Analytics & Business Intelligence brings together Excel, SQL, Python, Power BI, visualization, data modeling, and business metrics, with practical projects such as sales performance and customer retention analysis. Cybersecurity & Ethical Hacking covers fundamentals, network security, VAPT, web application security, Linux tools, SOC operations, incident response, and cloud security.',
      },
      {
        type: 'p',
        text: 'AI-Powered Digital Marketing & Growth combines marketing fundamentals with AI content, SEO and GEO, social media automation, performance marketing, analytics, CRM automation, and conversion optimization. Embedded Systems moves from embedded C and microcontroller architecture through ARM, Arduino and ESP32, RTOS, embedded Linux, communication protocols, and hardware-software integration.',
      },
      {
        type: 'h2',
        text: 'Use a small project as a test',
      },
      {
        type: 'p',
        text: 'Instead of waiting to feel certain, build something small and see how the process feels. Make a one-page dashboard, prototype a simple AI chatbot, practise a documented security exercise in an authorized environment, outline a marketing campaign, or wire a sensor to a microcontroller. Notice which questions keep your attention: the data cleaning, the debugging, the user research, or the system design.',
      },
      {
        type: 'p',
        text: 'A small project also gives you a concrete starting point for a portfolio. The goal is not to prove you already know everything. It is to learn how you like to think and what kind of feedback makes you want to keep going.',
      },
      {
        type: 'note',
        text: 'You do not need to choose the perfect domain on day one. Choose a direction, test it with real work, and adjust as you learn more.',
      },
    ],
  },
  {
    slug: 'rag-explained',
    category: 'AI & Data',
    kind: 'Explainer',
    title: 'RAG, explained: how retrieval makes language models more useful',
    excerpt:
      'Retrieval-augmented generation connects a language model to relevant information before it answers. Here is how the pieces fit together.',
    image: ragExplainedImage,
    imageAlt: 'Translucent blue spheres connected by lines in an abstract digital network',
    body: [
      {
        type: 'lead',
        text: 'Retrieval-augmented generation—usually shortened to RAG—is a way to give a large language model (LLM) relevant information before it answers a question. Instead of relying only on patterns learned during training, the system retrieves passages from a chosen knowledge source and passes them to the model as context.',
      },
      {
        type: 'p',
        text: 'That extra step is useful when an application needs to answer from specific documents, policies, notes, or product details. It also makes the retrieval step visible so you can inspect what the model was given.',
      },
      {
        type: 'h2',
        text: 'The basic loop',
      },
      {
        type: 'ul',
        items: [
          'Prepare the source: collect documents or records you trust, split them into manageable chunks, and store those chunks with useful metadata.',
          'Index the content: turn each chunk into a numerical representation called an embedding and store it in a vector database or search index.',
          'Retrieve context: when a user asks a question, find the chunks that are most relevant to that question.',
          'Generate the answer: pass the retrieved passages and the user’s question to the LLM through an API, with clear instructions about how to use the context.',
          'Evaluate the result: check whether the right passages were retrieved, whether the answer is supported by them, and where the system still fails.',
        ],
      },
      {
        type: 'h2',
        text: 'Why evaluation is part of the build',
      },
      {
        type: 'p',
        text: 'RAG is not a single feature you switch on. Quality depends on several steps: how documents are cleaned, how chunks are sized, how embeddings are stored and searched, how prompts are written, and how the model responds when the retrieved context is incomplete. A demo can look convincing while still missing common questions.',
      },
      {
        type: 'p',
        text: 'Teams often evaluate retrieval and generation separately. Retrieval checks ask whether the right source passages appear in the results. Generation checks ask whether the final answer stays grounded in the provided context, answers the question clearly, and avoids inventing details when the source does not cover it. Building a small set of test questions early makes those checks much easier.',
      },
      {
        type: 'h2',
        text: 'What a RAG project can show',
      },
      {
        type: 'p',
        text: 'For a learner, a focused RAG project is a practical way to demonstrate several skills at once: working with LLM APIs, using vector databases, designing prompts, handling metadata, and thinking about evaluation. Choose a narrow, well-defined collection of source material, document the system design, and be honest about its limits. A clear explanation of what the system can and cannot answer is often more impressive than a large demo with no evaluation.',
      },
      {
        type: 'note',
        text: 'RAG does not make a model all-knowing. It gives the model better context—and gives you a retrieval step you can inspect and improve.',
      },
    ],
  },
  {
    slug: 'ai-engineering-beyond-tools',
    category: 'AI & Data',
    kind: 'Field notes',
    title: 'What AI engineering actually involves beyond using AI tools',
    excerpt:
      'Using an AI tool is one part of the picture. AI engineering is about integrating models into reliable software and deploying something people can use.',
    image: aiEngineeringImage,
    imageAlt: 'Close-up of colorful code highlighted on a dark screen',
    body: [
      {
        type: 'lead',
        text: 'It is easy to confuse familiarity with AI tools with AI engineering. Knowing how to prompt a chatbot helps, but building an AI product requires work around the model: connecting inputs, handling failures, designing backend services, and deploying a system that people can actually use.',
      },
      {
        type: 'p',
        text: 'The AI Engineering domain is built around that wider view. Students start with Python and AI APIs, then move into model integration, backend development, AI application architecture, and deployment.',
      },
      {
        type: 'h2',
        text: 'The model is one component',
      },
      {
        type: 'p',
        text: 'In a real application, the model usually sits in the middle of a flow. A request may need validation, context from a database, a call to an external API, a timeout or retry strategy, structured output parsing, logging, and a clear response back to the user. Each of those pieces affects reliability and usability.',
      },
      {
        type: 'p',
        text: 'That is why application architecture matters. A notebook that produces a promising response is a starting point. A maintainable application separates concerns so the model call can be swapped, tested, monitored, and updated without forcing a rewrite of everything around it.',
      },
      {
        type: 'h2',
        text: 'Core building blocks',
      },
      {
        type: 'ul',
        items: [
          'Python: the language used to connect models, data, and backend services.',
          'AI APIs: interfaces that let an application send prompts or inputs and receive model outputs.',
          'Model integration: shaping inputs, handling outputs, and working with the constraints of the provider or model.',
          'Backend development: endpoints, validation, storage, authentication where needed, and error handling.',
          'AI application architecture: deciding how the user interface, services, data, and model layer fit together.',
          'Deployment: packaging and running the application in an environment where users can access it and where changes can be managed.',
        ],
      },
      {
        type: 'h2',
        text: 'What a portfolio project can show',
      },
      {
        type: 'p',
        text: 'A useful portfolio project does not need to be huge. A small tool that genuinely helps with a task can show more than a glossy prototype. For example, a backend service that accepts a question, calls an AI API, validates the response, stores a record of the request, and exposes a simple interface gives you plenty to discuss in an interview.',
      },
      {
        type: 'p',
        text: 'Document the architecture, include setup instructions, explain how you handle bad inputs and API failures, and describe the trade-offs you made around response time and cost. Those details show engineering judgment, not just model familiarity.',
      },
      {
        type: 'note',
        text: 'The goal is not simply to call a model. It is to make the application around it useful, reliable, and maintainable.',
      },
    ],
  },
  {
    slug: 'dashboards-to-decisions',
    category: 'AI & Data',
    kind: 'Explainer',
    title: 'Dashboards are not decisions: how BI turns data into action',
    excerpt:
      'Business intelligence connects clean data, clear metrics, and real business questions so teams can act with confidence rather than guess from charts.',
    image: dashboardsToDecisionsImage,
    imageAlt: 'A laptop displaying an analytics dashboard with charts and key metrics',
    body: [
      {
        type: 'lead',
        text: 'A dashboard can look polished and still leave a team guessing. Business intelligence is the practice of turning raw data into clear context for decisions: defining metrics, modeling data, visualizing patterns, and connecting the numbers back to business questions.',
      },
      {
        type: 'p',
        text: 'The Data Analytics & Business Intelligence domain reflects that full path. It brings together Excel for business analytics, SQL, Python for data analysis, Power BI, data visualization, data modeling, and business metrics and KPI analysis, then applies them through industry projects, case studies, and portfolio development.',
      },
      {
        type: 'h2',
        text: 'Start with the question',
      },
      {
        type: 'p',
        text: 'Before choosing a chart, decide what decision the work should support. Are we trying to understand why sales moved, which customers stay, where costs are changing, or whether a campaign produced useful leads? A clear question narrows the data you need and makes the output easier to act on.',
      },
      {
        type: 'p',
        text: 'Metric definitions matter just as much. If two teams calculate revenue, retention, or conversion differently, their dashboards will disagree even when the underlying data is sound. Defining business metrics and KPIs early keeps the analysis consistent.',
      },
      {
        type: 'h2',
        text: 'Build the pipeline in steps',
      },
      {
        type: 'ul',
        items: [
          'Collect and clean: use spreadsheets, SQL, or Python to bring data together and deal with missing or inconsistent values.',
          'Model the data: organize tables and relationships so measures behave predictably and can be reused.',
          'Visualize with purpose: use Power BI and clear chart choices to highlight comparisons, trends, and exceptions instead of decorating the page.',
          'Explain the takeaway: pair each view with the context a decision-maker needs—what changed, why it matters, and what to check next.',
        ],
      },
      {
        type: 'h2',
        text: 'What project examples teach',
      },
      {
        type: 'p',
        text: 'The catalog’s practical projects cover different business questions: a sales performance dashboard, customer retention analysis, financial performance analysis, supply chain analytics, HR analytics, and marketing campaign analysis. Working through more than one example helps you see that the method stays similar while the metrics, audience, and story change.',
      },
      {
        type: 'p',
        text: 'For a portfolio, explain your assumptions, show how you defined key metrics, and include the recommendation that follows from the analysis. A dashboard with a clear decision behind it is far easier to discuss in an interview than a collection of charts with no context.',
      },
      {
        type: 'note',
        text: 'Students should finish with projects they can demonstrate in interviews, not just certificates.',
      },
    ],
  },
  {
    slug: 'soc-vs-vapt',
    category: 'Security',
    kind: 'Role guide',
    title: 'SOC vs VAPT: understanding defensive and offensive security roles',
    excerpt:
      'Security teams need people who watch for threats and people who test systems for weaknesses. Here is how the two paths differ.',
    image: socVsVaptImage,
    imageAlt: 'Green code streaming down a dark screen',
    body: [
      {
        type: 'lead',
        text: 'Cybersecurity work is often split between defending live systems and testing them for weaknesses. Two common entry points are the Security Operations Center (SOC) and Vulnerability Assessment & Penetration Testing (VAPT). Both start from strong fundamentals, but the daily rhythm and focus are different.',
      },
      {
        type: 'p',
        text: 'The Cybersecurity & Ethical Hacking domain prepares learners across both sides: fundamentals, network security, ethical hacking, VAPT, web application security, Linux and security tools, SOC operations, threat detection and incident response, and cloud security fundamentals.',
      },
      {
        type: 'h2',
        text: 'What a SOC role focuses on',
      },
      {
        type: 'p',
        text: 'SOC teams watch for suspicious activity and respond when something needs attention. That work involves monitoring alerts, understanding what normal looks like across systems, investigating potential threats, and following clear escalation steps. The catalog lists SOC Analyst (L1) and Security Operations Associate among its potential roles.',
      },
      {
        type: 'p',
        text: 'The relevant topics are Security Operations Center (SOC) and Threat Detection & Incident Response, supported by network security, Linux tools, and cloud fundamentals. Good SOC work depends on careful documentation and clear communication, not just tool familiarity.',
      },
      {
        type: 'h2',
        text: 'What VAPT focuses on',
      },
      {
        type: 'p',
        text: 'Vulnerability assessment and penetration testing look for weaknesses before an attacker can use them. Practitioners assess systems, test web applications, and report findings with enough context for teams to fix them. The catalog lists Junior Penetration Tester and Vulnerability Assessment Analyst among its potential roles.',
      },
      {
        type: 'p',
        text: 'Ethical hacking fundamentals and web application security sit at the center of this path. Authorization and scope are essential: security testing should only happen against systems you own or have explicit permission to assess in a controlled learning environment.',
      },
      {
        type: 'h2',
        text: 'A shared foundation',
      },
      {
        type: 'p',
        text: 'The two paths overlap more than they separate. Both rely on Cybersecurity Fundamentals, Network Security, Linux & Security Tools, Web Application Security, and Cloud Security Fundamentals. The catalog also points toward broader roles such as Cybersecurity Analyst, Information Security Analyst, and Junior Security Consultant, where an understanding of both defense and testing is useful.',
      },
      {
        type: 'ul',
        items: [
          'Choose SOC work if you enjoy monitoring, investigation, and coordinated response.',
          'Explore VAPT if you enjoy methodical testing, web security, and writing clear findings.',
          'Build both foundations first; the overlap makes it easier to move between roles later.',
        ],
      },
      {
        type: 'note',
        text: 'Offense and defense are not opposites here. They share the same goal: helping organizations find and fix weaknesses before they cause harm.',
      },
    ],
  },
  {
    slug: 'ai-digital-marketing-fundamentals',
    category: 'Marketing',
    kind: 'Field notes',
    title: 'How AI is reshaping digital marketing without replacing the fundamentals',
    excerpt:
      'AI tools can speed up content, research, and automation, but growth still depends on audience understanding, clear positioning, and measurable campaigns.',
    image: aiDigitalMarketingImage,
    imageAlt: 'A wooden desk with a laptop, notebook, headphones, and marketing books',
    body: [
      {
        type: 'lead',
        text: 'AI has made it faster to draft copy, explore ideas, and automate routine marketing tasks. That speed is useful, but it does not replace the basics: understanding an audience, choosing a clear message, and measuring what works.',
      },
      {
        type: 'p',
        text: 'The AI-Powered Digital Marketing & Growth domain starts with Digital Marketing Fundamentals and builds from there into AI-powered content creation, SEO and Generative Engine Optimization (GEO), social media marketing and automation, performance marketing and paid advertising, marketing analytics and data-driven strategies, email marketing and CRM automation, AI tools for marketing, growth hacking and conversion optimization, and campaign management and lead generation.',
      },
      {
        type: 'h2',
        text: 'What changes with AI',
      },
      {
        type: 'p',
        text: 'AI tools can help teams move through the first draft faster. They can suggest content angles, summarize research, generate variations for social posts or emails, and support automation across social, email, and CRM workflows. They can also surface patterns in campaign data that a person might otherwise take longer to notice.',
      },
      {
        type: 'p',
        text: 'The key is to treat AI output as a starting point that still needs judgment. A generated draft can be fluent and still miss the audience, the offer, or the facts. Human review keeps the message accurate and on brand.',
      },
      {
        type: 'h2',
        text: 'What still sets campaigns apart',
      },
      {
        type: 'ul',
        items: [
          'Positioning: knowing who the audience is, what they need, and why your message is relevant.',
          'SEO and GEO: creating clear, useful content that answers real questions and is easy for search and generative engines to understand.',
          'Performance marketing: running paid campaigns with clear objectives, sensible testing, and attention to the numbers that matter.',
          'Analytics and conversion optimization: using data to see what happened, then improving the journey instead of guessing.',
          'CRM and email automation: building helpful follow-ups that match where a person is in their decision.',
        ],
      },
      {
        type: 'h2',
        text: 'Roles the domain points toward',
      },
      {
        type: 'p',
        text: 'The catalog lists a broad set of potential roles: Digital Marketing Analyst, Performance Marketing Associate, SEO Specialist, Growth Marketing Associate, Marketing Automation Specialist, Social Media Strategist, Digital Marketing Executive, and Marketing Analytics Associate. The common thread is not a single tool. It is the ability to connect creative work with strategy and measurement.',
      },
      {
        type: 'note',
        text: 'AI can help you produce more. Fundamentals decide whether what you produce is worth publishing.',
      },
    ],
  },
  {
    slug: 'embedded-c-to-rtos',
    category: 'Embedded',
    kind: 'Explainer',
    title: 'From embedded C to RTOS: what embedded systems engineers build',
    excerpt:
      'Embedded systems sit inside devices that sense, decide, and act. Explore the path from microcontrollers and protocols to real-time operating systems.',
    image: embeddedCToRtosImage,
    imageAlt: 'An engineer working with automated machinery in a bright lab',
    body: [
      {
        type: 'lead',
        text: 'Embedded systems are the hardware-software layer inside devices that sense the world, make decisions, and act. A microcontroller reading a temperature sensor, a motor controller adjusting speed, or a device communicating over a serial bus all depend on embedded software and careful hardware integration.',
      },
      {
        type: 'p',
        text: 'The Embedded Systems domain follows that path from low-level programming through to integrated projects. It covers Embedded C Programming, Microcontroller Architecture, ARM Fundamentals, Arduino & ESP32, RTOS Fundamentals, Embedded Linux Fundamentals, UART, SPI, I2C and CAN protocols, Sensor & Actuator Interfacing, Hardware-Software Integration, Debugging & Testing, and Embedded Systems Projects.',
      },
      {
        type: 'h2',
        text: 'Start close to the hardware',
      },
      {
        type: 'p',
        text: 'Embedded C is about working within real constraints: limited memory, specific registers, timing, and peripherals that must be configured correctly. Microcontroller architecture and ARM fundamentals help you understand what happens underneath the code, while Arduino and ESP32 provide approachable platforms for prototyping ideas and testing interactions with sensors and actuators.',
      },
      {
        type: 'p',
        text: 'At this stage, small wins matter. Reading a sensor, controlling an output, and responding to a button press teach the loop between code, circuit, and physical behavior.',
      },
      {
        type: 'h2',
        text: 'Make devices talk and respond on time',
      },
      {
        type: 'p',
        text: 'Real systems rarely live on a single chip. UART, SPI, I2C, and CAN protocols connect microcontrollers with sensors, displays, and other devices, and each has its own trade-offs around wiring, speed, and distance. As projects grow, RTOS fundamentals introduce tasks, scheduling, and timing so multiple activities can share processor time predictably. Embedded Linux fundamentals extend the picture to larger systems that need richer software and connectivity.',
      },
      {
        type: 'h2',
        text: 'What the work looks like day to day',
      },
      {
        type: 'p',
        text: 'Embedded work moves between hardware and software. Engineers read datasheets, integrate components, inspect signals, debug timing issues, test edge cases, and document how a device behaves. The catalog lists potential roles across this range: Embedded Software Engineer, Firmware Developer, Embedded Systems Engineer, Junior Firmware Engineer, Hardware-Software Integration Engineer, and Embedded Testing Engineer.',
      },
      {
        type: 'p',
        text: 'A project can be modest—a sensor-driven controller, a small device that shares data over a protocol, or a prototype with clear user feedback—and still demonstrate the core skill: making software behave reliably in the physical world.',
      },
      {
        type: 'note',
        text: 'In embedded systems, “it compiles” is only the beginning. The real test is how the device behaves in the physical world.',
      },
    ],
  },
]

function countWords(post) {
  const parts = [post.title, post.excerpt]

  for (const block of post.body) {
    if (block.text) parts.push(block.text)
    if (block.items) parts.push(...block.items)
  }

  return parts.join(' ').trim().split(/\s+/).length
}

export const blogPosts = posts.map((post) => ({
  ...post,
  readTime: `${Math.max(1, Math.ceil(countWords(post) / 200))} min read`,
}))

export const featuredPost = blogPosts[0]
export const latestPosts = blogPosts.slice(1)

export function getPostBySlug(slug) {
  return blogPosts.find((post) => post.slug === slug)
}

export function getRelatedPosts(post, limit = 3) {
  const others = blogPosts.filter((candidate) => candidate.slug !== post.slug)
  const sameCategory = others.filter((candidate) => candidate.category === post.category)
  const differentCategory = others.filter((candidate) => candidate.category !== post.category)

  return [...sameCategory, ...differentCategory].slice(0, limit)
}
