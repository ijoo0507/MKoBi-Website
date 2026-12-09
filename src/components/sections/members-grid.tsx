import Container from "@/components/ui/container";
import MemberCard from "@/components/ui/member-card";
import SectionHeading from "@/components/ui/section-heading";
import type { MemberGroup } from "@/types/site";

const slug = (s: string) => s.toLowerCase().replace(/\s+/g, "-");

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
    <Container aria-labelledby="cohorts-title" className="py-16 sm:py-20">
      <SectionHeading id="cohorts-title" title={heading} description={description} />

      <div className="space-y-14">
        {groups.map((group) => {
          const id = slug(group.title);
          return (
            <section key={group.title} aria-labelledby={id}>
              <div className="mb-6 flex items-center gap-4">
                <h3 id={id} className="text-xl font-semibold tracking-tight sm:text-2xl">
                  {group.title}
                </h3>
                <div className="h-px flex-1 bg-[var(--border)]" />
              </div>
              <div className="grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-3 sm:gap-x-6 lg:grid-cols-5">
                {group.members.map((member) => (
                  <MemberCard key={`${group.title}-${member.name}`} {...member} />
                ))}
              </div>
            </section>
          );
        })}
      </div>
    </Container>
  );
}
