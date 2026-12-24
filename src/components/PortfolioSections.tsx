"use client";

import { useId, useState } from "react";
import Image from "next/image";
import WorldClocks from "./WorldClocks";
import BrandMark from "./BrandMark";
import "./sections.css";
import "./workflow.css";

const showTestimonials = false;

const services = [
  [
    "Editing",
    "editing.png",
    "I cut the strongest takes into a sequence that feels natural.",
    "I time each transition to the action and leave room for reactions that say more than dialogue.",
  ],
  [
    "Storytelling",
    "storytelling.jpg",
    "I find the moment that draws people in and build the story around it.",
    "For an interview, that might mean opening with the result, then showing the choices that led there.",
  ],
  [
    "Sound design",
    "sound-design.jpeg",
    "I layer in footsteps, room tone and subtle effects to make each scene feel real.",
    "I clean up background noise and balance dialogue with music so every word comes through.",
  ],
  [
    "Color grading",
    "colorgrading.jpg",
    "I match shots and shape the mood with light and color.",
    "I keep skin tones natural and product colors consistent across cameras and locations.",
  ],
];

const process = [
  [
    "Share the brief",
    "Share your audience, platforms and deadline.",
  ],
  [
    "Send your footage",
    "Send a link to your clips and brand files.",
  ],
  [
    "Review the cut",
    "Leave notes on the timeline. I’ll refine the pacing, color and sound.",
  ],
  [
    "Get your final files",
    "Download the master and a cut for each platform.",
  ],
];

// Replace each placeholder href with the final video URL.
const edits = [
  { title: "The Passage", poster: "passage", href: "#passage" },
  { title: "Before Sunrise", poster: "sunrise", href: "#sunrise" },
  { title: "In Flight", poster: "flight", href: "#flight" },
  { title: "Ancient Streets", poster: "ruins", href: "#ruins" },
];

function TopEdits() {
  return (
    <section id="work" aria-labelledby="work-title">
      <div className="work-content">
        <h2 id="work-title">Hall of Frame</h2>
        <p className="section-note">Top edits in portrait and widescreen.</p>
        <div className="mx-auto grid grid-cols-2 gap-3 md:grid-cols-3 md:grid-rows-2 md:gap-4">
          {edits.map(({ title, poster, href }) => (
            <a
              key={poster}
              href={href}
              aria-label={title}
              onClick={(event) => {
                if (href.startsWith("#")) event.preventDefault();
              }}
              className="edit-preview overflow-hidden rounded-2xl shadow-sm ring-1 shadow-black/10 ring-black/10 odd:max-md:row-start-1 even:max-md:col-span-2 odd:md:row-span-2"
            >
              <Image
                src={"/preview-" + poster + ".jpg"}
                alt=""
                fill
                unoptimized
              />
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M7 4 20 12 7 20Z" fill="currentColor" />
              </svg>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

const questions = [
  [
    "What do you need to quote a project?",
    "Send a brief, the amount of raw footage, your target runtime, and your deadline. Include any extra versions, like a vertical cut for social media.",
  ],
  [
    "How long will my edit take?",
    "Timing depends on the footage, the number of versions, and how much work the sound and color need. I’ll confirm a schedule with you before we start.",
  ],
  [
    "Can you work with an existing edit?",
    "Yes. Send your current cut and tell me what you want to improve. I can focus on the story, pacing, color, or sound.",
  ],
  [
    "How do revisions work?",
    "We’ll agree on review rounds up front. When you watch the cut, add a timestamp to each note so I can find the exact moment you want to change.",
  ],
  [
    "Can I get both vertical and landscape versions?",
    "Yes. Tell me where you plan to publish. I’ll adjust framing, pacing, and text placement for each version.",
  ],
];

// Preview copy only. Replace with approved client quotes and attribution before publishing.
const samples = [
  [
    "Mira Shah", "miramakes", "1",
    "We sent over six hours of interviews. Ace opened the film with a line from the very last take.\n\nIt’s the clearest I’ve ever heard us explain why we started.",
  ],
  [
    "Field Studio", "fieldstudio", "#17332e",
    "That little click when the case shuts made the whole product feel more tangible.",
  ],
  [
    "Arjun Mehta", "arjunonfilm", "2",
    "I thought the pause before the answer was too long. Ace asked me to watch it once with the room tone back in.\n\nWe kept the pause. It’s my favorite part of the interview now.",
  ],
  [
    "Studio North", "madebynorth", "#151515",
    "The jacket finally looks the same shade of green in every shot. 🙌",
  ],
  [
    "Leah Park", "leahcuts", "3",
    "I usually spend a whole afternoon writing timecodes for revisions. This time we left three notes on the first cut and signed off the next morning.",
  ],
  [
    "Dev Rao", "devinframe", "4",
    "We shot the podcast next to a busy road. You could hear a bus go by every few minutes.\n\nI listened to the final mix on headphones and forgot we’d even had a noise problem.",
  ],
  [
    "Half Light", "halflightfilms", "#482778",
    "The trailer gives away just enough. That cut to black gets me every time.",
  ],
  [
    "Nia Brooks", "niainmotion", "8",
    "The vertical edit kept the punchline intact. Even on a phone, you can see the reaction that makes the scene work.\n\nSo glad we asked for a separate Shorts cut.",
  ],
  [
    "Open Table Films", "opentablefilms", "#ad4929",
    "You can hear the oil hit the pan just before the kitchen comes into view. Such a small detail, but it pulls you straight into the restaurant.",
  ],
  [
    "Sam Ellis", "samshoots", "manu",
    "The first cut felt like my channel. Even the awkward little jokes survived. 😂",
  ],
  [
    "Chapter Two", "chaptertwo", "#2349a4",
    "Our launch moved up two days. Ace sent the widescreen film first so we could finish the landing page.\n\nThe social cuts arrived that evening, captioned and ready to post.",
  ],
  [
    "Daybreak Run Club", "daybreakruns", "#775420",
    "The whole room went quiet when the music dropped out and all you could hear was the runners breathing. What a finish.",
  ],
];

function Disclosure({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  const id = useId();
  const [open, setOpen] = useState(false);
  return (
    <>
      <button
        className="disclosure"
        aria-controls={id}
        aria-expanded={open}
        onClick={() => setOpen(!open)}
      >
        {title}
        <span aria-hidden="true">+</span>
      </button>
      <div className="answer" id={id} inert={!open}>
        <div>{children}</div>
      </div>
    </>
  );
}

function Avatar({ id }: { id: string }) {
  return <Image className="size-5 shrink-0 rounded-full object-cover" src={"/workflow-" + id + ".webp"} width={20} height={20} unoptimized alt="" />;
}

const messages = [
  "Hey! Are you free for a project?",
  "Yes, I’m up for a project.",
  "Sounds good!",
  "Yes, we can discuss it further.",
];

const exportsList = [
  ["YouTube", "16:9", "sunrise"],
  ["Shorts", "9:16", "flight"],
  ["Reels", "9:16", "passage"],
];

function ProcessArt({ step }: { step: number }) {
  return (
    <div className="process-art" aria-hidden="true">
      {step === 0 && (
        <div className="brief-chat">
          {messages.map((message, index) => (
            <div key={message}>
              {index % 2 ? <BrandMark avatar /> : <Avatar id="1" />}
              <span>{message}</span>
            </div>
          ))}
        </div>
      )}
      {step === 1 && (
        <div className="transfer">
          <div className="folder">
            {[0, 1, 2].map(index => (
              <Image key={index} src="/workflow-doc.svg" alt="" width={32} height={40} />
            ))}
          </div>
          <div className="transfer-beams"><i /><i /><i /></div>
          <div className="drive"><i /><i /><i /></div>
        </div>
      )}
      {step === 2 && (
        <div className="review-window">
          <Image src="/editing.png" alt="" width={1935} height={1040} unoptimized />
          <div className="review-note"><span>00:02</span> Hold this shot a little longer.</div>
          {["You", "Ace"].map((name, index) => (
            <div className="pointer-tag" key={name}>
              <svg width="20" height="20" viewBox="0 0 20 20" fill="currentColor">
                <path d="M2 3Q2 1 4 2L16 6Q18 7 15 8L12 9L16 13Q17 14 14 16L9 12L8 15Q7 18 6 16Z" />
              </svg>
              <span>{index ? <BrandMark avatar /> : <Avatar id="1" />}{name}</span>
            </div>
          ))}
        </div>
      )}
      {step === 3 && (
        <div className="delivery">
          {exportsList.map(([name, format, poster]) => (
            <div className="export-slot" key={name}>
              <div className="export-card">
                <Image src={"/preview-" + poster + ".jpg"} width={192} height={72} alt="" unoptimized />
                <div className="flex items-center justify-between">
                  <strong>{name}_Final.mp4</strong><small>{format}</small>
                </div>
                <span>✓ Ready to upload</span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default function PortfolioSections() {
  return (
    <>
      <TopEdits />
      <div className="portfolio-sections">
        <section id="process">
          <h2>How we work</h2>
          <p className="section-note">
            You bring the footage. We shape the story together, one cut at a
            time.
          </p>
          <ol className="process-grid">
            {process.map(([title, copy], index) => (
              <li key={title} className="rounded-xl bg-white p-6 shadow-sm shadow-black/5 ring-1 ring-black/5 md:p-8">
                <ProcessArt step={index} />
                <h3>{title}</h3>
                <p>{copy}</p>
              </li>
            ))}
          </ol>
        </section>

        <section id="services">
          <h2>Services</h2>
          <p className="section-note">From the first cut to the final color grade and sound mix.</p>
          <div className="service-grid">
            {services.map(([name, image, summary, detail]) => (
              <article
                className="service rounded-xl bg-white shadow-sm shadow-black/5 ring-1 ring-black/5"
                key={name}
              >
                <div className="card-art">
                  <Image
                    src={"/" + image}
                    alt={name + " in DaVinci Resolve"}
                    fill
                    unoptimized
                  />
                </div>
                <div className="card-copy">
                  <p>{summary}</p>
                  <Disclosure title={name}>
                    <p>{detail}</p>
                  </Disclosure>
                </div>
              </article>
            ))}
          </div>
        </section>

        {showTestimonials && (
          <section id="testimonials">
            <h2>Client testimonials</h2>
            <p className="sample-label">Preview with sample profiles and reviews</p>
            <div className="quotes">
              {samples.map(([name, handle, avatar, quote]) => (
                <figure key={handle}>
                  <figcaption>
                    {avatar.startsWith("#") ? (
                      <span className="review-logo" style={{ backgroundColor: avatar }} aria-hidden="true">
                        {name.split(" ").map(word => word[0]).join("")}
                      </span>
                    ) : <Avatar id={avatar} />}
                    <div>
                      <strong>{name}</strong>
                      <span>@{handle}</span>
                    </div>
                  </figcaption>
                  <blockquote>{quote}</blockquote>
                </figure>
              ))}
            </div>
          </section>
        )}

        <div className="studio-info">
          <section id="about">
            <h2>About Me</h2>
            <p>I’m an independent editor based in India. You work directly with me on the story, the cut, and the final mix.</p>
          </section>
          <WorldClocks />
        </div>

        <section id="faq">
          <h2>Frequently asked questions</h2>
          <div>
            {questions.map(([question, answer]) => (
              <div className="question" key={question}>
                <Disclosure title={question}>
                  <p>{answer}</p>
                </Disclosure>
              </div>
            ))}
          </div>
        </section>
      </div>
    </>
  );
}
