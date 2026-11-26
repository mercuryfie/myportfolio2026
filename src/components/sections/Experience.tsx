

type Props = {
    lang: "en" | "ko";
};

export default function Experience({ lang }: Props) {
    return (
        <section id="experience">
            <h2>
                {lang === "en" ? "Experience" : "경력"}
            </h2>
        </section>
    );
}