import { useEffect, useRef, useState } from "react"
import { createPortal } from "react-dom"
import "./ValorantPopup.css"

const APPLY_URL =
  "https://docs.google.com/forms/d/1mBvBBEQ2vNeK9uvKVQlMqTtMyJiPhzFVZ0b0oWKxyRc/viewform"

const INSTAGRAM_URL =
  "https://www.instagram.com/p/Db7j0XpmVn-/"

const STORAGE_KEY = "vex-notices-2027-hide-until-v2"

const benefits = [
  ["◎", "개인 맞춤 피드백"],
  ["◇", "팀 전술과 실전 훈련"],
  ["↗", "데이터 기반 분석"],
  ["☆", "대회 참가와 진출 지원"],
]

export default function ValorantPopup() {
  const dialogRef = useRef(null)
  const [hideToday, setHideToday] = useState(false)
  const [noticeIndex, setNoticeIndex] = useState(0)

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return

    try {
      if (Number(localStorage.getItem(STORAGE_KEY)) > Date.now()) {
        return
      }
    } catch {
      // 저장소 사용이 제한돼도 알림은 표시합니다.
    }

    const previouslyFocused = document.activeElement
    const previousOverflow = document.body.style.overflow

    if (!dialog.open) {
      dialog.showModal()
    }

    document.body.style.overflow = "hidden"

    const restoreScroll = () => {
      document.body.style.overflow = previousOverflow
    }

    dialog.addEventListener("close", restoreScroll)

    return () => {
      dialog.removeEventListener("close", restoreScroll)

      if (dialog.open) {
        dialog.close()
      }

      restoreScroll()

      if (
        previouslyFocused instanceof HTMLElement &&
        previouslyFocused.isConnected
      ) {
        previouslyFocused.focus()
      }
    }
  }, [])

  function closePopup() {
    if (hideToday) {
      const tomorrow = new Date()
      tomorrow.setHours(24, 0, 0, 0)

      try {
        localStorage.setItem(
          STORAGE_KEY,
          String(tomorrow.getTime())
        )
      } catch {
        // 저장이 불가능해도 닫기는 동작합니다.
      }
    }

    dialogRef.current?.close()
  }

  function changeNotice(index) {
    setNoticeIndex(index)
    dialogRef.current?.scrollTo({
      top: 0,
      behavior: "instant",
    })
  }

  if (typeof document === "undefined") return null

  return createPortal(
    <dialog
      ref={dialogRef}
      className="vex-vp"
      aria-labelledby="vex-vp-title"
      aria-describedby="vex-vp-description"
      onCancel={(event) => {
        event.preventDefault()
        closePopup()
      }}
    >
      <nav className="vex-vp__pages" aria-label="알림 선택">
        <button
          type="button"
          aria-pressed={noticeIndex === 0}
          onClick={() => changeNotice(0)}
        >
          01 프로 시드 확정
        </button>

        <button
          type="button"
          aria-pressed={noticeIndex === 1}
          onClick={() => changeNotice(1)}
        >
          02 발로란트 모집
        </button>
      </nav>

      {noticeIndex === 0 ? (
        <div className="vex-vp__body vex-vp__seed">
          <button
            type="button"
            className="vex-vp__x"
            aria-label="팝업 닫기"
            onClick={closePopup}
          >
            ×
          </button>

          <span className="vex-vp__seed-kicker">
            VEX E-SPORTS / PUBG PC
          </span>

          <h2 id="vex-vp-title">
            2027 PUBG KOREA LEAGUE
            <strong>프로 시드 확정</strong>
          </h2>

          <img
            className="vex-vp__seed-poster"
            src="/images/hero/2027-pkl-seed.jpg"
            alt="2027 PUBG KOREA LEAGUE 한국 프로팀 8개 팀 안내, Vex E-Sports 포함"
          />

          <div
            id="vex-vp-description"
            className="vex-vp__seed-copy"
          >
            <p className="vex-vp__seed-highlight">
              🏆 대한민국 PUBG 프로팀 8개 팀 중 하나,
              <br />
              Vex E-Sports.
            </p>

            <p>
              2027 PUBG KOREA LEAGUE 프로 시드를 확보하며
              <br />
              국내 프로 무대에서 새로운 시즌을 맞이합니다.
            </p>

            <div className="vex-vp__seed-points">
              <p>🎮 PUBG PC 1군 프로팀 운영</p>
              <p>
                🎓 현역 감독과 코치진이 직접 지도하는
                <br />
                VEX ACADEMY
              </p>
            </div>

            <p>
              프로 무대에서 쌓은 경험을
              다음 세대의 배움으로 이어갑니다.
              <br />
              2027년에도 계속될 벡스의 도전을
              함께 응원해주세요.
            </p>
          </div>

          <a
            className="vex-vp__apply"
            href="https://vex-academy.vercel.app/#vex-activities"
          >
            구단 활동과 아카데미 살펴보기 ↗
          </a>

          <button
            type="button"
            className="vex-vp__next"
            onClick={() => changeNotice(1)}
          >
            다음 안내: 발로란트 수강생 모집 →
          </button>
        </div>
      ) : (
        <div className="vex-vp__body">
          <button
            type="button"
            className="vex-vp__x"
            aria-label="팝업 닫기"
            onClick={closePopup}
          >
            ×
          </button>

          <div className="vex-vp__brand">
            <img
              src="/images/hero/vex-hero-logo.png"
              alt="Vex E-Sports"
            />
            <span>VEX ACADEMY</span>
          </div>

          <span className="vex-vp__badge">
            NEW CLASS / 신규 수강생 모집
          </span>

          <h2 id="vex-vp-title">
            발로란트반
            <strong>신규 개설</strong>
          </h2>

          <p
            id="vex-vp-description"
            className="vex-vp__description"
          >
            <b>취미부터 프로게이머 도전까지</b>
            <span>당신의 목표에 맞춘 체계적인 코칭</span>
          </p>

          <div
            className="vex-vp__divider"
            aria-hidden="true"
          />

          <ul className="vex-vp__benefits">
            {benefits.map(([icon, label]) => (
              <li key={label}>
                <span aria-hidden="true">{icon}</span>
                {label}
              </li>
            ))}
          </ul>

          <p className="vex-vp__recruit">
            입문자부터 개인과 팀 단위까지 모집
          </p>

          <a
            className="vex-vp__apply"
            href={APPLY_URL}
            target="_blank"
            rel="noopener noreferrer"
            onClick={closePopup}
          >
            수강 상담 및 신청하기
            <span aria-hidden="true">→</span>
            <span className="vex-vp__sr">새 창</span>
          </a>

          <a
            className="vex-vp__details"
            href={INSTAGRAM_URL}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="인스타그램에서 자세히 보기 (새 창)"
          >
            <svg
              className="vex-vp__instagram"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.7"
              aria-hidden="true"
              focusable="false"
            >
              <rect x="3" y="3" width="18" height="18" rx="5" />
              <circle cx="12" cy="12" r="4" />
              <circle
                cx="17.5"
                cy="6.5"
                r="1"
                fill="currentColor"
                stroke="none"
              />
            </svg>

            <span
              className="vex-vp__details-divider"
              aria-hidden="true"
            />

            <span>자세히 보기</span>

            <svg
              className="vex-vp__external"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
              focusable="false"
            >
              <path d="M6 18 18 6M6 6h12v12" />
            </svg>
          </a>
        </div>
      )}

      <footer className="vex-vp__footer">
        <label>
          <input
            type="checkbox"
            checked={hideToday}
            onChange={(event) => setHideToday(event.target.checked)}
          />
          오늘 하루 보지 않기
        </label>

        <button type="button" onClick={closePopup}>
          닫기
        </button>
      </footer>
    </dialog>,
    document.body
  )
}
