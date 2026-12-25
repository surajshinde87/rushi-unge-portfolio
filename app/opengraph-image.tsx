import { ImageResponse } from 'next/og';
export const alt = 'Rushikesh Unge — Data Analyst and Business Intelligence Portfolio';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';
export default function OpenGraphImage() {
  return new ImageResponse(
    <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', padding: '68px', background: 'radial-gradient(circle at 82% 30%, #304a32 0, #17231a 34%, #101511 72%)', color: '#eef1e8', fontFamily: 'Arial' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 20, letterSpacing: 4, color: '#c6f277' }}><span>RU. / PORTFOLIO</span><span>DATA · INSIGHTS · BI</span></div>
      <div style={{ display: 'flex', flexDirection: 'column' }}>
        <div style={{ fontSize: 30, color: '#a9b6a5', marginBottom: 24 }}>RUSHIKESH UNGE</div>
        <div style={{ fontSize: 94, lineHeight: 1, letterSpacing: -6, fontWeight: 700 }}>Making data</div>
        <div style={{ fontSize: 94, lineHeight: 1, letterSpacing: -6, fontWeight: 700, color: '#c6f277' }}>make sense.</div>
      </div>
      <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 19, color: '#a9b6a5', letterSpacing: 2 }}><span>POWER BI · SQL · EXCEL · PYTHON</span><span>PUNE, INDIA</span></div>
    </div>, size
  );
}
