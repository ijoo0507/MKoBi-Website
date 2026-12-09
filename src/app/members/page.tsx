import Hero from "@/components/sections/hero";
import MembersGrid from "@/components/sections/members-grid";
import MemberCard from "@/components/ui/member-card";
import Container from "@/components/ui/container";
import SectionHeading from "@/components/ui/section-heading";
import { executiveBoard, memberGroups, founders } from "@/data/site";

export default function MembersPage() {
  return (
    <>
      <Hero title="Members" />

      <Container aria-labelledby="eboard-title" className="pb-4">
        <SectionHeading id="eboard-title" title="Executive Board" />
        <div className="grid grid-cols-2 gap-x-4 gap-y-8 sm:gap-x-6 lg:grid-cols-4">
          {executiveBoard.members.map((member) => (
            <MemberCard key={member.name} {...member} />
          ))}
        </div>
      </Container>

      <MembersGrid heading="Cohorts" groups={memberGroups} />

      <Container aria-labelledby="founders-title" className="pb-24">
        <SectionHeading
          id="founders-title"
          title="Founders"
        />
        <div className="grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-3 sm:gap-x-6 lg:grid-cols-5">
          {founders.members.map((member) => (
            <MemberCard key={member.name} {...member} />
          ))}
        </div>
      </Container>
    </>
  );
}
