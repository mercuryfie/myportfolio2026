

type AboutProps = {
    lang: "en" | "ko";
};

export default function About({ lang }: Props) {
    return (
        <section id="about">
            {/*<h2>About</h2>*/}
            {lang === "en" ? (
                <>
            <div className="pa_box eng">

                        <h2>About</h2>
                        <p className="intro">
                            Hi, I’m Dowon. I’m a frontend engineer who enjoys turning ideas into polished digital experiences.
                        </p>
                        <p className="intro">
                            For me, development is more than translating a specification into code. When I receive a brief, I look at the bigger picture and consider different approaches, comparing A, B, and C options to find a clearer, more intuitive, and effective solution. I enjoy exploring alternatives rather than simply following the first idea.
                        </p>
                        <p className="intro">
                            My interests lie between visual design and technology. I care about how an interface feels as much as how it works, and I enjoy refining interaction, layout, visual details, and responsive behavior.
                            I’m currently working at DJMEDI as a Frontend Engineer, contributing to web-based products and user interfaces. Outside of work, I’m also building DD and ㅇㅇ as side projects, exploring ideas from concept to implementation.
                        </p>
                        <p className="intro">

                            Away from my computer, I spend my time climbing, figure skating, and running. These activities challenge me in different ways and often influence how I approach creative and technical problems.
                        </p>
            </div>
                    </>
                    ) : (
            <div className="pa_box kor">
                <p className="intro">
                    안녕하세요. 저는 이도원입니다.
                    아이디어를 실제 프로덕트로 발전시키는 일을 좋아하는 프론트엔드 엔지니어입니다.

                </p>
                <p className="intro">
                    저에게 개발은 정해진 기획서를 코드로 옮기는 작업만을 의미하지 않습니다.
                    하나의 요구사항을 받으면 먼저 전체적인 목적과 사용자의 입장에서 생각하고, A안·B안·C안처럼 여러 방향을 비교해봅니다.
                    어떤 방식이 더 직관적인지, 어떤 선택이 사용하기 편한지,
                    그리고 지금의 요구사항에서 한 단계 더 나은 결과를 만들 수 있는 방법은 무엇인지 고민합니다.
                    처음 제시된 방법을 그대로 따르기보다 다양한 가능성을 살펴본 후 가장 적절한 방향을 선택하는 과정을 중요하게 생각합니다.
                </p>
                <p className="intro">
                    현재는 DJMEDI에서 프론트엔드 엔지니어로 근무하며
                    웹 기반 서비스와 사용자 인터페이스를 개발하고 있습니다.
                    업무와 별개로 DD와 ㅇㅇ 등의 사이드 프로젝트도 진행하며,
                    아이디어를 직접 구체화하고 처음부터 결과물까지 만들어보는 경험을 쌓고 있습니다.
                </p>
                <p className="intro">
                    업무 외에는 클라이밍, 피겨 스케이팅,
                    러닝을 하며 시간을 보냅니다.
                    서로 다른 방식으로 몸과 집중력을 사용하는 활동을 좋아하고,
                    이런 경험들이 새로운 문제를 바라보는 방식에도 영향을 준다고 생각합니다.
                </p>
            </div>

            )}
        </section>
    );
}