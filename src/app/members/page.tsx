import Hero from "@/components/sections/hero";
import MembersGrid from "@/components/sections/members-grid";
import MemberCard from "@/components/ui/member-card";
import Container from "@/components/ui/container";
import SectionHeading from "@/components/ui/section-heading";
import { executiveBoard, memberGroups, founders } from "@/data/site";

export default function MembersPage() {
  return (
    <>
      <Hero
        eyebrow="Members"
        title="The people who shape the MKoBi community."
        subtitle="Meet the executive board, member cohorts, and founders who define the club."
      />

      <Container className="pb-20">
        <SectionHeading
          title="Executive Board"
          description="The leadership team guiding the direction, culture, and growth of MKoBi."
        />

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {executiveBoard.members.map((member) => (
            <MemberCard key={member.name} {...member} size="compact" />
          ))}
        </div>
      </Container>

      <MembersGrid
        heading="Member Cohorts"
        description="Our member community is organized by semester-based cohorts."
        groups={memberGroups}
      />

      <Container className="pb-24">
        <SectionHeading
          title="Founders"
          description="The original founding members who helped establish MKoBi and shape its long-term vision."
        />

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {founders.members.map((member) => (
            <MemberCard key={member.name} {...member} size="compact" />
        ))}
        </div>
      </Container>
    </>
  );
}