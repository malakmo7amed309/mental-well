# Mental Well

A mental wellbeing web app with a standard depression and anxiety self-check (PHQ-9 and GAD-7), clear results, a PDF report, breathing exercises, a mood dashboard, a guided support chat and a doctors directory. Graduation project by Malak Mohamed.

**Live demo:** https://mental-well.pages.dev

> Mental Well is a screening aid. It is not a medical diagnosis and does not replace a professional. If you feel unsafe, call ambulance 123 or the Egyptian Ministry of Health mental health hotline 16328.

![Home](docs/home.png)

## Features

- **Self-check**: the 9 PHQ-9 and 7 GAD-7 questions in standard order, a review step where you can change any answer, then animated score rings and a plain-language explanation.
- **Safety first**: if question 9 (thoughts of self-harm) is above 0, or scores are high, a clear notice shows emergency numbers and a path to professionals.
- **PDF report** of your result, with the disclaimer.
- **Support guide** (`/support`): a scripted, guided chat with pre-written caring replies and simple coping steps. It does not use AI, does not diagnose, and always shows the emergency numbers.
- **Dashboard and history**: your PHQ-9 and GAD-7 scores over time, streak, mood check-in, tips.
- **Breathing exercise** with a guided animation and soft tones.
- **Resources**, **doctors directory** (sample profiles for the demo), light and dark theme, fully responsive.
- **Sign in / sign up** talk to the project's ASP.NET backend. The address is set in `lib/auth.ts`.
- **Clear my data** on the profile page removes your answers, history and mood entries from this browser.

![Result](docs/result.png)
![Support guide on mobile](docs/support-mobile.png)

## Tech stack

Next.js 16 (App Router, static export), React 19, TypeScript, Tailwind CSS 4, shadcn/ui and Radix, Framer Motion, Recharts, jsPDF, React Hook Form and Zod.

## Run locally

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # static site in ./out
```

## Notes

- Your answers and history are stored only in your browser (localStorage).
- PHQ-9 and GAD-7 are public-domain screening questionnaires, free to use.
- The doctors listed are sample profiles with illustrative portraits, not real practitioners.
- Hotline source: Ministry of Health and Population support site, https://100millionseha.eg/happiness/contact
