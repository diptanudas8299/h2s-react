import { ClipboardList, Users, Target, Rocket, Lightbulb } from "lucide-react";

const STEPS = [
  { Icon: ClipboardList, title: "Register for Hackathon", body: "Sign up now to participate in the hackathon." },
  { Icon: Users, title: "Form your Teams", body: "Collaborate with like-minded individuals to form teams." },
  { Icon: Target, title: "Choose a Challenge", body: "Select from the list of challenges provided." },
  { Icon: Rocket, title: "Innovate and Develop", body: "Work on your solutions, supported by resources and mentorship." },
  { Icon: Lightbulb, title: "Submit Your Solution", body: "Present your innovative ideas for evaluation." },
];

export default function HowToParticipate() {
  return (
    <section id="how" className="section">
      <div className="container">
        <p className="eyebrow">How to Participate?</p>
        <div className="steps">
          {STEPS.map(({ Icon, title, body }) => (
            <div key={title} className="step">
              <div className="step__icon"><Icon size={24} /></div>
              <h4>{title}</h4>
              <p>{body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
