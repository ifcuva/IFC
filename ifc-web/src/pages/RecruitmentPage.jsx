import { useState } from 'react';
import { motion as Motion, AnimatePresence } from 'framer-motion';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import RegistrationCountdown from '../components/RegistrationCountdown';
import { recruitmentFaqs } from '../data/recruitmentFaq';
import './RecruitmentPage.css';

const recruitmentSchedule = [
  {
    id: 'open-house',
    name: 'Open House',
    description: 'Meet every chapter',
    tone: 'orange',
    events: [
      { day: 'Sat', date: 'Jan 23', detail: 'Group A · Night 1, Block 1', time: '7:30–10:00 p.m.' },
      { day: 'Sun', date: 'Jan 24', detail: 'Group B · Night 2, Block 1', time: '7:30–10:00 p.m.' },
      { day: 'Mon', date: 'Jan 25', detail: 'Group A · Night 1, Block 2', time: '7:30–10:00 p.m.' },
      { day: 'Tue', date: 'Jan 26', detail: 'Group B · Night 2, Block 2', time: '7:30–10:00 p.m.' },
    ],
  },
  {
    id: 'first-round',
    name: 'First Round',
    description: 'Three nights',
    tone: 'blue-light',
    events: [
      { day: 'Wed', date: 'Jan 27', detail: 'Night 1' },
      { day: 'Thu', date: 'Jan 28', detail: 'Night 2' },
      { day: 'Fri', date: 'Jan 29', detail: 'Night 3' },
    ],
  },
  {
    id: 'second-round',
    name: 'Second Round',
    description: 'Three nights',
    tone: 'blue-medium',
    events: [
      { day: 'Sat', date: 'Jan 30', detail: 'Night 1' },
      { day: 'Sun', date: 'Jan 31', detail: 'Night 2' },
      { day: 'Mon', date: 'Feb 1', detail: 'Night 3' },
    ],
  },
  {
    id: 'third-round',
    name: 'Third Round',
    description: 'Three nights',
    tone: 'blue-dark',
    events: [
      { day: 'Tue', date: 'Feb 2', detail: 'Night 1' },
      { day: 'Wed', date: 'Feb 3', detail: 'Night 2' },
      { day: 'Thu', date: 'Feb 4', detail: 'Night 3' },
    ],
  },
  {
    id: 'final-days',
    name: 'Final Days',
    description: 'Final Hours & Bid Day',
    tone: 'navy',
    events: [
      { day: 'Fri', date: 'Feb 5', detail: 'Final Hours' },
      { day: 'Sat', date: 'Feb 6', detail: 'Bid Day', accent: true },
    ],
  },
];

export default function RecruitmentPage() {
  const [openId, setOpenId] = useState(null);

  return (
    <>
      <Navbar />
      <main className="recruitment-page">
        <header className="recruitment-page__header">
          <div className="recruitment-page__header-inner">
            <h1 className="recruitment-page__title">Recruitment</h1>
          </div>
        </header>

        <section className="recruitment-page__registration" aria-labelledby="registration-title">
          <div className="recruitment-page__registration-inner">
            <div className="recruitment-page__registration-top">
              <div>
                <h2 id="registration-title" className="recruitment-page__registration-title">
                  Register for Spring 2027 Rush
                </h2>
              </div>
              <a
                href="https://uvaifc2027.mycampusdirector2.com/"
                className="recruitment-page__signup-button"
                target="_blank"
                rel="noopener noreferrer"
              >
                Click Here to Register
              </a>
            </div>

            <p className="recruitment-page__dates">January 23–February 6, 2027</p>
            <RegistrationCountdown />
          </div>
        </section>

        <div className="recruitment-page__inner">
          <section className="recruitment-page__overview" aria-labelledby="overview-title">
            <h2 id="overview-title">How recruitment works</h2>
            <p>
              To participate in rush, you must{' '}
              <a
                href="https://uvaifc2027.mycampusdirector2.com/"
                className="recruitment-page__overview-link"
                target="_blank"
                rel="noopener noreferrer"
              >
                register
              </a>{' '}
              through CampusDirector. You will receive all official invitations and bids through
              the platform.
            </p>
            <p>
              Open House does not require an invitation. You will visit every chapter, meet
              members, and get a feel for all of your options.
            </p>
            <p>
              Every round after Open House is invitation-only. Invitations for the next round are
              sent at the end of each round, narrowing your schedule as recruitment progresses.
            </p>
          </section>

          <section className="recruitment-page__schedule" aria-labelledby="schedule-title">
            <div className="recruitment-page__schedule-heading">
              <div>
                <p className="recruitment-page__eyebrow">January 23–February 6</p>
                <h2 id="schedule-title">Spring 2027 schedule</h2>
              </div>
            </div>

            <div className="recruitment-page__schedule-list">
              {recruitmentSchedule.map((phase) => (
                <section
                  key={phase.id}
                  className={`recruitment-page__schedule-phase recruitment-page__schedule-phase--${phase.tone}`}
                  aria-labelledby={`${phase.id}-title`}
                >
                  <div className="recruitment-page__phase-label">
                    <div>
                      <h3 id={`${phase.id}-title`}>{phase.name}</h3>
                      <p>{phase.description}</p>
                    </div>
                  </div>
                  <ol
                    className="recruitment-page__event-list"
                    style={{ '--event-count': phase.events.length }}
                  >
                    {phase.events.map((event) => (
                      <li
                        key={`${event.date}-${event.detail}`}
                        className={`recruitment-page__event ${event.accent ? 'recruitment-page__event--accent' : ''}`}
                      >
                        <p className="recruitment-page__event-date">
                          <span>{event.day}</span>
                          {event.date}
                        </p>
                        <p className="recruitment-page__event-detail">{event.detail}</p>
                        {event.time && (
                          <p className="recruitment-page__event-time">{event.time}</p>
                        )}
                      </li>
                    ))}
                  </ol>
                </section>
              ))}
            </div>
          </section>

          <section className="recruitment-page__faq" aria-labelledby="faq-title">
            <h2 id="faq-title" className="recruitment-page__faq-heading">
              Frequently asked questions
            </h2>
            <div className="recruitment-page__faq-list">
              {recruitmentFaqs.map((faq) => {
                const isOpen = openId === faq.id;
                return (
                  <article
                    key={faq.id}
                    className={`recruitment-page__faq-item ${isOpen ? 'recruitment-page__faq-item--open' : ''}`}
                  >
                    <button
                      type="button"
                      className="recruitment-page__faq-trigger"
                      onClick={() => setOpenId(isOpen ? null : faq.id)}
                      aria-expanded={isOpen}
                      aria-controls={`faq-answer-${faq.id}`}
                      id={`faq-question-${faq.id}`}
                    >
                      <span className="recruitment-page__faq-question">{faq.question}</span>
                      <span className="recruitment-page__faq-icon" aria-hidden="true">
                        <svg
                          width="18"
                          height="18"
                          viewBox="0 0 20 20"
                          fill="none"
                          xmlns="http://www.w3.org/2000/svg"
                        >
                          <path
                            d="M5 7.5L10 12.5L15 7.5"
                            stroke="currentColor"
                            strokeWidth="1.75"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                      </span>
                    </button>
                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <Motion.div
                          id={`faq-answer-${faq.id}`}
                          className="recruitment-page__faq-answer-wrap"
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ type: 'spring', bounce: 0, duration: 0.32 }}
                          role="region"
                          aria-labelledby={`faq-question-${faq.id}`}
                        >
                          <div className="recruitment-page__faq-answer">
                            {faq.answer}
                            {faq.link && (
                              <>
                                {' '}
                                <a href={faq.link} target="_blank" rel="noopener noreferrer">
                                  Open the fee waiver form
                                </a>
                              </>
                            )}
                          </div>
                        </Motion.div>
                      )}
                    </AnimatePresence>
                  </article>
                );
              })}
            </div>
          </section>

          <section className="recruitment-page__contact" aria-labelledby="contact-title">
            <p className="recruitment-page__contact-label">Questions?</p>
            <h2 id="contact-title">Ask Jack Copeland</h2>
            <p>Vice President of Membership</p>
            <a
              href="mailto:ifcvicepresidentofmembership@gmail.com"
              className="recruitment-page__contact-link"
            >
              ifcvicepresidentofmembership@gmail.com
            </a>
          </section>
        </div>
      </main>
      <Footer />
    </>
  );
}
