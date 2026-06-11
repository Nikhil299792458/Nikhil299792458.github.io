import Badge from "../ui/Badge";

type SkillCardProps = {
  title: string;
  skills: string[];
};

export default function SkillCard({ title, skills }: SkillCardProps) {
  return (
    <article className="rounded-lg border border-line bg-white p-5 shadow-card">
      <h3 className="font-serif text-xl font-bold text-ink-950">{title}</h3>
      <div className="mt-4 flex flex-wrap gap-2">
        {skills.map((skill) => (
          <Badge key={skill}>{skill}</Badge>
        ))}
      </div>
    </article>
  );
}
