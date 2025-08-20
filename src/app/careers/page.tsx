import { Header } from '@/components/header';
import { Footer } from '@/components/footer';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import Image from 'next/image';

const jobPostings = [
    {
        title: "HR Specialist",
        details: {
            Gender: "Any",
            Nationality: "Any",
            Age: "21-35",
            "Probation Period": "Two months",
            Salary: "12-14K",
            "Working Hours": "9 hours/day, 4 days off/month (shift system)",
            Location: "P3"
        },
        requirements: [
            "Meticulous and quick-thinking.",
            "Able to follow departmental arrangements, practical and reliable."
        ],
        responsibilities: [
            "Handle daily affairs of the agency department, respond to work groups, and review activity forms."
        ]
    },
    {
        title: "Administrative Specialist",
        details: {
            Salary: "Probation: 10,000 RMB, Post-probation: 12,000 RMB + Performance Bonus",
            "Working Hours": "9 hours/day, 4 days off/month, schedule-based",
            Gender: "Any",
            Age: "21-35",
            Nationality: "Any",
            Education: "College degree or higher",
            "Language Requirement": "Proficient in Chinese and English for smooth communication."
        },
        requirements: [
            "Strong execution skills, proactive in learning, and service-oriented.",
            "No large tattoos, no bad habits.",
            "Direct hires from any country with no work experience in the Philippines are preferred."
        ],
        responsibilities: [
            "Responsible for the company's administrative management services, mainly for office and vehicle management.",
            "Administrative work requires 24-hour shifts and adherence to company arrangements.",
            "Good communication skills and service awareness."
        ]
    },
    {
        title: "UI Designer",
        details: {
            Salary: "Negotiable",
            "Working Hours": "9 hours/day, 4 days off/month",
            Gender: "Any",
            Age: "21-32",
            Nationality: "Any",
            Education: "University degree or higher",
            "Language Requirement": "Not required"
        },
        requirements: [
            "2+ years of work experience, with a major in art/design preferred.",
            "Proficient in design software such as PS, AI, Sketch; knowledge of C4D, AE, PR is a plus.",
            "Good artistic foundation and aesthetic sense, able to flexibly control design style.",
            "Proactive, good at collaboration, strong comprehension, open-minded, able to maintain work enthusiasm and creative passion.",
            "High sense of responsibility, conscientious, and proactive.",
            "Applicants must provide a recent portfolio; interviews will not be granted without one."
        ],
        responsibilities: [
            "Responsible for website banner design and providing flexible visual solutions.",
            "Able to quickly respond to and efficiently handle urgent issues and design challenges.",
            "Contribute to the development of design specifications and methodologies to ensure consistency in experience and standards.",
            "Complete other design tasks assigned by leadership.",
            "(Note: Salary is negotiable for highly skilled candidates.)"
        ]
    }
];

export default function CareersPage() {
  return (
    <div className="flex flex-col min-h-screen bg-background">
      <Header />
      <main className="flex-1 container py-12">
        <div className="w-full max-w-4xl mx-auto space-y-8">
            <div className="text-center mb-12">
                <h1 className="text-4xl font-bold mb-2">Wintru Careers</h1>
                <p className="text-lg text-muted-foreground">Join our team and build the future of entertainment.</p>
            </div>
            <Card>
                <CardHeader>
                    <CardTitle>Wintru Corporate Culture</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4 text-muted-foreground">
                    <p>
                        Wintru's corporate culture is people-oriented, viewing employees as the company's most valuable asset. We offer compensation and benefits that far exceed the industry average, along with immense opportunities for growth. We provide the highest base salaries and commissions in the sector, coupled with a profit-sharing plan that gives our top performers the chance to share in the company's success. Many of our employees have achieved their financial goals in a remarkably short time.
                    </p>
                    <p>
                        Due to the company's rapid growth, we prioritize internal promotions. Many employees advance from specialists to department heads and directors within just one or two years, achieving significant leaps in both income and position. The company's care for its employees is ever-present; we do our utmost to make our staff feel valued through comprehensive support in accommodation, dining, vacation benefits, and medical assistance.
                    </p>
                </CardContent>
            </Card>
            <div className="text-center mt-12">
                <Image src="https://res.cloudinary.com/ddoewyjwc/image/upload/v1755680397/raw_avcxui.png" alt="Wintru Team" width={800} height={400} className="rounded-lg border" data-ai-hint="corporate team meeting" />
            </div>

            <div className="space-y-8 mt-12">
                <h2 className="text-3xl font-bold text-center">Open Positions</h2>
                {jobPostings.map((job, index) => (
                    <Card key={index}>
                        <CardHeader>
                            <CardTitle>{job.title}</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-6">
                            <div className="grid grid-cols-2 gap-4 text-sm text-muted-foreground">
                                {Object.entries(job.details).map(([key, value]) => (
                                    <div key={key}>
                                        <span className="font-semibold text-foreground">{key}:</span> {value}
                                    </div>
                                ))}
                            </div>
                            <div>
                                <h3 className="font-semibold text-lg mb-2 text-foreground">Requirements</h3>
                                <ul className="list-disc pl-5 space-y-1 text-muted-foreground">
                                    {job.requirements.map((req, i) => (
                                        <li key={i}>{req}</li>
                                    ))}
                                </ul>
                            </div>
                            <div>
                                <h3 className="font-semibold text-lg mb-2 text-foreground">Responsibilities</h3>
                                <ul className="list-disc pl-5 space-y-1 text-muted-foreground">
                                    {job.responsibilities.map((resp, i) => (
                                        <li key={i}>{resp}</li>
                                    ))}
                                </ul>
                            </div>
                        </CardContent>
                    </Card>
                ))}
            </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
