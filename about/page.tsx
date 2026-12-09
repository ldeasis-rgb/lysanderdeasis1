import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

const skills = [
  "HTML5 & CSS3",
  "JavaScript (ES6+) / TypeScript",
  "React & Next.js",
  "Tailwind CSS",
  "Node.js & Express",
  "MongoDB / PostgreSQL",
  "Git & GitHub",
  "UI/UX Design & Figma",
];

export default function About() {
  return (
    <div className="space-y-8 max-w-3xl mx-auto">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">About Me</h1>
        <p className="text-muted-foreground mt-1">
          Get to know more about my journey, work ethic, and technical expertise.
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>My Story</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4 text-muted-foreground leading-relaxed">
          <p>
            Hi! I&apos;m Franzen Osera, a dedicated web developer with a keen eye for clean design 
            and seamless user experiences. I enjoy turning creative ideas into functional, 
            fast, and accessible digital products.
          </p>
          <p>
            Whether working on front-end interfaces or back-end architecture, I strive to write 
            maintainable code and continuously adapt to modern web development standards.
          </p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Skills & Technologies</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex flex-wrap gap-2">
            {skills.map((skill) => (
              <span
                key={skill}
                className="rounded-md bg-secondary px-3 py-1 text-sm text-secondary-foreground"
              >
                {skill}
              </span>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}