import Container from "@/components/ui/container";
import MemberCard from "@/components/ui/member-card";
import SectionHeading from "@/components/ui/section-heading";
import type { MemberGroup } from "@/types/site";

export default function MembersGrid({
  heading,
  description,
  groups,
}: {
  heading: string;
  description?: string;
  groups: MemberGroup[];
}) {
  return (
    <Container className="py-20">
      <SectionHeading title={heading} description={description} />

      <div className="space-y-14">
        {groups.map((group) => (
          <section key={group.title}>
            <div className="mb-6 flex items-center gap-4">
              <h3 className="text-xl font-semibold tracking-tight sm:text-2xl">
                {group.title}
              </h3>
              <div className="h-px flex-1 bg-[var(--border)]" />
            </div>

            <div className="grid grid-cols-2 gap-6 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
              {group.members.map((member) => (
                <MemberCard key={`${group.title}-${member.name}`} {...member} />
              ))}
            </div>
          </section>
        ))}
      </div>
    </Container>
  );
}