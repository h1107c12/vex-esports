import { useState } from "react"
import {
  academyData,
  ACADEMY_URL,
} from "../../data/academyData"
import "./AcademySection.css"

export default function AcademySection() {
  const [selectedGame, setSelectedGame] = useState("pubg")
  const game = academyData[selectedGame]

  return (
    <section
      id="academy-curriculum"
      className="vex-academy"
      aria-labelledby="vex-academy-title"
    >
      <div className="vex-academy__inner">
        <header className="vex-academy__heading">
          <span className="vex-academy__eyebrow">
            VEX ACADEMY
          </span>

          <h2 id="vex-academy-title">
            취미의 즐거움부터
            <br />
            프로 무대를 향한 도전까지
          </h2>

          <p>
            자신의 실력과 목표에 맞는 훈련을
            <br />
            VEX ACADEMY에서 시작하세요.
          </p>
        </header>

        <div
          className="vex-academy__tabs"
          aria-label="교육 종목 선택"
        >
          {Object.entries(academyData).map(([key, item]) => (
            <button
              key={key}
              type="button"
              aria-pressed={selectedGame === key}
              aria-controls="vex-academy-content"
              onClick={() => setSelectedGame(key)}
            >
              {item.label}
            </button>
          ))}
        </div>

        <div id="vex-academy-content">
          <div className="vex-academy__introduction">
            <h3>{game.title}</h3>

            {game.introduction.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>

          <div className="vex-academy__courses">
            {game.courses.map((course) => (
              <article
                key={course.id}
                className="vex-academy__card"
              >
                <div className="vex-academy__card-heading">
                  <span>{game.label}</span>
                  <h4>{course.name}</h4>
                  <p>{course.headline}</p>
                </div>

                <div className="vex-academy__card-body">
                  <p className="vex-academy__audience">
                    {course.audience}
                  </p>

                  <p className="vex-academy__description">
                    {course.description}
                  </p>

                  <ol className="vex-academy__lessons">
                    {course.lessons.map((lesson) => (
                      <li key={lesson.title}>
                        <h5>{lesson.title}</h5>
                        <p>{lesson.text}</p>
                      </li>
                    ))}
                  </ol>
                </div>
              </article>
            ))}
          </div>
        </div>

        <footer className="vex-academy__footer">
          <p>
            어떤 과정이 맞을지 고민된다면
            <br />
            수강 전 상담에서 목표와 현재 실력을 이야기해주세요.
          </p>

          <a href={ACADEMY_URL}>
            아카데미 자세히 보기 ↗
          </a>
        </footer>
      </div>
    </section>
  )
}
