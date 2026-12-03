"use client"

import { useEffect, useState } from "react"

// Five-day forecast for Mosman Park from Open-Meteo (free, no key). Same behaviour as the Frog Hollow pop-up:
// it floats in the lower right corner when shown, and once closed it stays closed for the visit.
const URL =
  "https://api.open-meteo.com/v1/forecast?latitude=-32.006&longitude=115.762&daily=weather_code,temperature_2m_max&timezone=Australia%2FPerth&forecast_days=5"

const ICON: Record<string, string> = {
  sun: "<circle cx=\"11\" cy=\"11\" r=\"4\"/><path d=\"M11 1.5v3M11 17.5v3M1.5 11h3M17.5 11h3M4.3 4.3l2.1 2.1M15.6 15.6l2.1 2.1M4.3 17.7l2.1-2.1M15.6 6.4l2.1-2.1\"/>",
  part: "<circle cx=\"8.5\" cy=\"8\" r=\"3.2\"/><path d=\"M8.5 1.5v1.8M2 8h1.8M3.9 3.4l1.3 1.3M13.1 3.4l-1.3 1.3\"/><path d=\"M7.5 18.5h9a3.2 3.2 0 0 0 .3-6.4 4.4 4.4 0 0 0-8.4.9 2.8 2.8 0 0 0-.9 5.5z\"/>",
  cloud: "<path d=\"M5.5 17.5h11a3.6 3.6 0 0 0 .4-7.2 5 5 0 0 0-9.6 1 3.1 3.1 0 0 0-1.8 6.2z\"/>",
  rain: "<path d=\"M5.5 13.5h11a3.6 3.6 0 0 0 .4-7.2 5 5 0 0 0-9.6 1 3.1 3.1 0 0 0-1.8 6.2z\"/><path d=\"M8 16l-1 3M12 16l-1 3M16 16l-1 3\"/>",
  storm: "<path d=\"M5.5 13.5h11a3.6 3.6 0 0 0 .4-7.2 5 5 0 0 0-9.6 1 3.1 3.1 0 0 0-1.8 6.2z\"/><path d=\"M11.5 14.5l-2 3.5h3l-2 3.5\"/>",
}
const LABEL: Record<string, string> = { sun: "Sunny", part: "Partly cloudy", cloud: "Cloudy", rain: "Rain", storm: "Storms" }
const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"]

function kind(c: number) {
  if (c <= 1) return "sun"
  if (c === 2) return "part"
  if (c >= 95) return "storm"
  if ((c >= 51 && c <= 67) || (c >= 80 && c <= 82)) return "rain"
  return "cloud"
}

type Day = { date: string; kind: string; temp: number }

export default function Weather({ show }: { show: boolean }) {
  const [days, setDays] = useState<Day[] | null>(null)
  const [dismissed, setDismissed] = useState(false)

  useEffect(() => {
    let live = true
    fetch(URL)
      .then((r) => {
        if (!r.ok) throw new Error(String(r.status))
        return r.json()
      })
      .then((d) => {
        const t = d?.daily
        if (!live || !t?.time?.length) return
        setDays(
          t.time.map((iso: string, i: number) => {
            const p = iso.split("-")
            return { date: `${+p[2]} ${MONTHS[+p[1] - 1]}`, kind: kind(t.weather_code[i]), temp: Math.round(t.temperature_2m_max[i]) }
          }),
        )
      })
      .catch(() => {
        /* no forecast, no pop-up */
      })
    return () => {
      live = false
    }
  }, [])

  if (!days || dismissed) return null
  const on = show

  return (
    <aside className={`tw-weather${on ? " is-in" : ""}`} aria-label="Mosman Park weather" aria-hidden={!on}>
      <div className="tw-weather-head">
        <p>Mosman Park</p>
        <button type="button" className="tw-weather-close" aria-label="Close weather" tabIndex={on ? 0 : -1} onClick={() => setDismissed(true)}>
          <svg width="12" height="12" viewBox="0 0 16 16" aria-hidden="true">
            <path d="M2 2 L14 14 M14 2 L2 14" stroke="currentColor" strokeWidth="1.2" fill="none" />
          </svg>
        </button>
      </div>
      <ul className="tw-weather-days">
        {days.map((d) => (
          <li key={d.date}>
            <span>{d.date}</span>
            <svg
              width="18"
              height="18"
              viewBox="0 0 22 22"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.2"
              strokeLinecap="round"
              strokeLinejoin="round"
              role="img"
              aria-label={LABEL[d.kind]}
              dangerouslySetInnerHTML={{ __html: ICON[d.kind] }}
            />
            <span className="tw-weather-t">{d.temp}&deg;</span>
          </li>
        ))}
      </ul>
    </aside>
  )
}
