import Projects from "@/components/Projects";

export const metadata = {
    title: "Projects | Yumn Gauhar",
    description: "A showcase of my software engineering projects and developments.",
    openGraph: {
        title: "Projects | Yumn Gauhar",
        description: "A showcase of my software engineering projects and developments.",
        url: "/projects",
        type: "website",
        images: [
            {
                url: "/og-image.png",
                width: 1200,
                height: 630,
                alt: "Yumn Gauhar's Projects",
            },
        ],
    },
    twitter: {
        card: "summary_large_image",
        title: "Projects | Yumn Gauhar",
        description: "A showcase of my software engineering projects and developments.",
        images: ["/og-image.png"],
    },
};

export default function ProjectsPage() {
    return (
        <div className="min-h-screen pt-32 pb-20">
            <Projects />
        </div>
    );
}
