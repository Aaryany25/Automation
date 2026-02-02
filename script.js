(async () => {
  const delay = (ms) => new Promise((res) => setTimeout(res, ms));
  const randomDelay = (min, max) =>
    delay(Math.floor(Math.random() * (max - min + 1)) + min);

  const waitForElement = async (selector, timeout = 5000) => {
    const start = Date.now();
    while (Date.now() - start < timeout) {
      const el = document.querySelector(selector);
      if (el) return el;
      await delay(100);
    }
    return null;
  };

  // ===========================
  // FULL-STACK APPLICATION TEXT
  // ===========================
  const applicationText = `Hey,

I'm Abhishek Raut, a Full-Stack Developer with 1+ year of hands-on experience building and shipping production-grade web applications.

I work across the complete product lifecycle — from frontend architecture and backend systems to infrastructure, CI/CD, and production operations. Currently, I work as a Freelance Software Engineer at DevSync.in, owning backend services, deployments, and release pipelines for live business systems.

Highlights:
• Built and maintained scalable full-stack applications using React, Next.js, TypeScript, and Node.js.
• Designed backend systems using RESTful APIs, GraphQL, WebSockets, and microservices-based architectures.
• Implemented real-time features using Socket.io and Redis (PlaySync – 1,000+ active users, ~10ms sync latency).
• Worked with PostgreSQL, MongoDB, Redis, Prisma, and Mongoose for data modeling and performance optimization.
• Built CI/CD pipelines using Docker, GitHub Actions, and Argo CD for safe and frequent production releases.
• Experience deploying and operating systems on AWS (EC2, ECS, ECR, ASG) with monitoring via Prometheus and Grafana.
• Worked with monorepos and build optimization using Turborepo.
• Built and integrated AI workflows using LangChain, RAG pipelines, LLM agents, and n8n-based automation.
• Mentored 20+ developers and led small teams with a strong focus on code quality and delivery reliability.

Tech Stack:
Frontend: JavaScript, TypeScript, React.js, Next.js, Tailwind CSS, Zustand  
Backend: Node.js, Express.js, RESTful APIs, GraphQL, gRPC, WebSockets, Microservices, Nginx, Serverless Architecture  
Databases & Caching: MongoDB, PostgreSQL, Redis, Pinecone, Prisma, Mongoose  
DevOps & Tools: Docker, Kubernetes, AWS (EC2, ECS, ECR, ASG), Argo CD, Prometheus, Grafana, Turborepo, Git, GitHub Actions  
AI & Automation: LangChain, RAG, LLM Agents, n8n  

I enjoy working in early-stage startup environments where ownership, speed, and product thinking matter. I’d love to contribute as a Full-Stack Engineer and grow with your team.

Links:
GitHub: https://github.com/abhishekraut01  
LinkedIn: https://linkedin.com/in/sweabhishek  

Thanks for your time,  
Abhishek`;

  let appliedCount = 0;
  let skippedCount = 0;
  let scrollCount = 0;
  let processedButtons = new Set();

  console.log('%c🚀 Starting smart auto-apply on Wellfound...', 'color: green; font-weight: bold;');

  const handleRelocationQuestion = async () => {
    try {
      const firstRadio = document.querySelector(
        'input[name="qualification.location.action"]'
      );
      if (firstRadio) firstRadio.click();

      const dropdown = document.querySelector(
        '#form-input--qualification.location.locationId .select__control'
      );
      if (dropdown) {
        dropdown.click();
        await delay(500);
        const firstOption = document.querySelector('.select__menu-list div');
        if (firstOption) firstOption.click();
        await delay(1500);
        return true;
      }
    } catch {}
    return false;
  };

  const handleCustomQuestions = () => {
    document
      .querySelectorAll('[data-test^="RadioGroup-customQuestionAnswers"]')
      .forEach((group) => {
        const options = group.querySelectorAll('input[type="radio"]');
        if (options.length === 3) options[1].click();
        else if (options.length === 2) options[0].click();
      });
  };

  const processBatch = async () => {
    let buttons = [...document.querySelectorAll('button[data-test="LearnMoreButton"]')];
    buttons = buttons.filter((btn) => !processedButtons.has(btn));
    if (!buttons.length) return false;

    for (const btn of buttons) {
      processedButtons.add(btn);
      btn.scrollIntoView({ behavior: 'smooth', block: 'center' });
      await randomDelay(300, 700);
      btn.click();

      const applyBtn = await waitForElement(
        'button[data-test="JobDescriptionSlideIn--SubmitButton"]'
      );
      if (!applyBtn) {
        skippedCount++;
        continue;
      }

      if (applyBtn.disabled) {
        await handleRelocationQuestion();
        const closeBtn = await waitForElement('button[data-test="closeButton"]');
        if (closeBtn) closeBtn.click();
        skippedCount++;
        await randomDelay(500, 1000);
        continue;
      }

      handleCustomQuestions();

      const textarea = [...document.querySelectorAll('textarea')]
        .find((t) => !t.disabled && t.offsetParent !== null);

      if (textarea) {
        textarea.value = applicationText;
        textarea.dispatchEvent(new Event('input', { bubbles: true }));
      }

      await randomDelay(900, 1600);
      applyBtn.click();

      appliedCount++;
      await randomDelay(2000, 3500);

      const closeBtn = await waitForElement('button[data-test="closeButton"]');
      if (closeBtn) closeBtn.click();
    }
    return true;
  };

  while (scrollCount < 10) {
    const found = await processBatch();
    if (!found) {
      window.scrollTo({ top: document.body.scrollHeight, behavior: 'smooth' });
      scrollCount++;
      await randomDelay(1800, 2600);
    } else scrollCount = 0;
  }

  console.log('%c🎉 Auto-apply finished', 'color: limegreen; font-weight: bold;');
  console.log(`Applied: ${appliedCount}`);
  console.log(`Skipped: ${skippedCount}`);
})();