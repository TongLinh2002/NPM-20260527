import React from 'react'
import logoImg from '@/img/Clipboard - 2025-09-25 09.30.15 1@3x.png'
import avatarImg from '@/img/Avatar (头像)@3x.png'
import logoutImg from '@/img/Logout (退出)@3x.png'

const gradientBorderStyle: React.CSSProperties = {
  background: 'linear-gradient(180deg, rgba(255,255,255,1) 0%, rgba(94,177,255,1) 50%, rgba(255,255,255,1) 100%)',
  borderRadius: '200px',
  padding: '2px',
  display: 'inline-flex',
  flexShrink: 0,
  boxShadow:
    '0px 5px 10px 0px rgba(94,212,255,0.15), 0px 18px 18px 0px rgba(94,212,255,0.13), 0px 41px 25px 0px rgba(94,212,255,0.08), 0px 74px 28px 0px rgba(94,212,255,0.02)',
}

const gradientFillStyle: React.CSSProperties = {
  background: 'linear-gradient(276deg, #C7D8FF 0%, #5E9FFF 53.85%, #C7D8FF 100%)',
  borderRadius: '200px',
  display: 'inline-flex',
  alignItems: 'center',
  gap: 'clamp(6px, 0.55vw, 10px)',
  padding: 'clamp(8px, 0.75vw, 14px) clamp(16px, 1.6vw, 28px)',
  fontSize: 'clamp(13px, 1.1vw, 20px)',
  fontWeight: 500,
  color: '#1B3366',
  cursor: 'pointer',
  whiteSpace: 'nowrap' as const,
}

export default function Header() {
  const titleFontSize = 'clamp(26px, 3vw, 52px)'

  return (
    <header
      className="flex items-center justify-between px-6 z-10 shrink-0"
      style={{
        height: 'clamp(72px, 6vw, 110px)',
        background: '#EDF2FD',
        boxShadow: '0px 7px 22px 0px #D7DEF5',
      }}
    >
      {/* Left: logo + title */}
      <div className="flex items-center" style={{ gap: 'clamp(8px, 1vw, 20px)' }}>
        <img
          src={logoImg}
          alt="COMPAL NEXT"
          style={{
            height: 'clamp(54px, 5.5vw, 100px)',
            width: 'auto',
            flexShrink: 0,
          }}
        />
        <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
          {/* MPM-PCT two-layer gradient text */}
          <div style={{ position: 'relative', display: 'inline-block', lineHeight: 1.15 }}>
            {/* Layer 1: shadow outline */}
            <span
              aria-hidden="true"
              style={{
                position: 'absolute',
                inset: 0,
                fontFamily: '"Open Sans", sans-serif',
                fontWeight: 'bold',
                fontSize: titleFontSize,
                color: 'transparent',
                textShadow:
                  '0px 4px 4px rgba(14,87,208,0.4), 0px 1px 0px #FFFFFF, 1px 0px 0px #FFFFFF, 1px 1px 0px #FFFFFF, -1px 1px 0px #FFFFFF, 1px -1px 0px #FFFFFF, -1px -1px 0px #FFFFFF',
                userSelect: 'none',
                whiteSpace: 'nowrap',
              }}
            >
              MPM-PCT
            </span>
            {/* Layer 2: gradient fill */}
            <span
              style={{
                fontFamily: '"Open Sans", sans-serif',
                fontWeight: 'bold',
                fontSize: titleFontSize,
                background: 'linear-gradient(249.67deg, #ADE0F4 0%, #3D7AEF 54%, #3D7AEF 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
                whiteSpace: 'nowrap',
              }}
            >
              MPM-PCT
            </span>
          </div>
          <div
            style={{
              color: '#94a3b8',
              fontSize: 'clamp(10px, 1vw, 18px)',
              whiteSpace: 'nowrap',
              marginTop: '2px',
            }}
          >
            MPM program control tower
          </div>
        </div>
      </div>

      {/* Right: buttons */}
      <div className="flex items-center" style={{ gap: 'clamp(6px, 0.6vw, 12px)' }}>
        <div style={gradientBorderStyle}>
          <div style={gradientFillStyle}>
            <img
              src={avatarImg}
              alt="管理員"
              style={{ width: 'clamp(16px, 1.35vw, 24px)', height: 'clamp(16px, 1.35vw, 24px)' }}
            />
            管理員
          </div>
        </div>
        <div style={gradientBorderStyle}>
          <div style={gradientFillStyle}>
            <img
              src={logoutImg}
              alt="登出"
              style={{ width: 'clamp(16px, 1.35vw, 24px)', height: 'clamp(16px, 1.35vw, 24px)' }}
            />
            登出
          </div>
        </div>
      </div>
    </header>
  )
}
