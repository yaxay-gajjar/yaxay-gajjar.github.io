import { useState } from 'react'
import { contacts, inquiryTopics, mailtoHref, whatsappHref } from './data'

function ArrowIcon() {
  return (
    <svg className="arrow-icon" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M5 19 19 5M5 5h14v14" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

export function QuickInquiry() {
  const [topicId, setTopicId] = useState<(typeof inquiryTopics)[number]['id']>(inquiryTopics[0].id)
  const topic = inquiryTopics.find((item) => item.id === topicId) ?? inquiryTopics[0]

  return (
    <div className="quick-inquiry" data-reveal>
      <p className="eyebrow">
        <i />
        QUICK INQUIRY
      </p>
      <h3>Choose the conversation you need.</h3>
      <div className="inquiry-pills" role="group" aria-label="Inquiry topic">
        {inquiryTopics.map((item) => (
          <button
            key={item.id}
            type="button"
            className={item.id === topic.id ? 'is-active' : undefined}
            aria-pressed={item.id === topic.id}
            onClick={() => setTopicId(item.id)}
          >
            {item.label}
          </button>
        ))}
      </div>
      <p className="inquiry-preview">{topic.message}</p>
      <div className="hero-actions">
        <a className="btn btn-fill" href={whatsappHref(topic.message)} target="_blank" rel="noreferrer">
          WhatsApp directly
          <ArrowIcon />
        </a>
        <a className="btn btn-line" href={mailtoHref(topic.subject, topic.message)}>
          Send Email
          <ArrowIcon />
        </a>
      </div>
      <p className="inquiry-note">
        Opens WhatsApp or email to {contacts.advisoryPhone} / {contacts.advisoryEmail} with this note already filled in.
      </p>
    </div>
  )
}
