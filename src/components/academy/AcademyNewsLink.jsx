import "./AcademyNewsLink.css"

export default function AcademyNewsLink() {
  return (
    <section
      className="academy-news-link"
      aria-label="벡스 아카데미와 구단 활동 안내"
    >
      <div>
        <span>MORE ABOUT VEX</span>

        <h2>
          프로팀의 현장부터,
          <br className="academy-news-link__mobile" />
          나에게 맞는 교육 과정까지
        </h2>

        <p>
          1군과 아카데미의 활동, 구단 연습실과
          크리에이터 이야기를 만나보세요.
        </p>
      </div>

      <div className="academy-news-link__actions">
        <a href="https://vex-academy.vercel.app/#vex-activities">
          구단 활동과 소식 더보기 ↗
        </a>

        <a
          className="academy-news-link__secondary"
          href="https://vex-academy.vercel.app/#course-preview"
        >
          아카데미 커리큘럼 보기 ↗
        </a>
      </div>
    </section>
  )
}
