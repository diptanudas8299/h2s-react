import SectionHeader from "../components/SectionHeader.jsx";
import Card from "../components/Card.jsx";
import Button from "../components/Button.jsx";
import { PARTICIPANT_GROUPS } from "../data/content.js";

export default function WhoCanParticipate() {
  return (
    <section id="about" className="section">
      <div className="container">
        <SectionHeader
          eyebrow="About Hackathon"
          title="Who Can Participate?"
          description="Welcome to the Innovation Hackathon, an exhilarating platform designed to foster innovation and creativity in the domain of advanced technology and futuristic solutions. Organized by the National Center for Applied Research, this hackathon invites undergraduate students, graduate/postgraduate students, and PhD researchers to collaborate and solve critical challenges."
        />

        <div className="text-center mt-10">
          <Button as="a" href="#register" variant="primary">Apply Now</Button>
        </div>

        <p className="eyebrow mt-16">Who Can Participate?</p>
        <div className="group-grid mt-8">
          {PARTICIPANT_GROUPS.map((group) => (
            <Card key={group.title} className="group-card">
              <h3 className="heading-md">
                {group.title}<br />{group.sub}
              </h3>
            </Card>
          ))}
        </div>
        <p className="text-muted text-center mt-6" style={{ fontSize: 14 }}>
          Note: Working Professionals are not eligible to participate in the hackathon.
        </p>
      </div>
    </section>
  );
}
