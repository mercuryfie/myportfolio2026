

type Props = {
    lang: "en" | "ko";
};

export default function Projects({ lang }: Props) {
    return (
        <section id="projects">
            <h2>
                {lang === "en" ? "Projects" : "프로젝트"}
            </h2>
        </section>
    );
}