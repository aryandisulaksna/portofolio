import {
  Html,
  Head,
  Body,
  Container,
  Section,
  Text,
  Hr,
  Link,
  Preview,
  Font,
} from '@react-email/components'

interface AutoReplyTemplateProps {
  name: string
  kebutuhan: string
  message: string
}

export default function AutoReplyTemplate({
  name = 'Sobat',
  kebutuhan = 'Peluang kerja',
  message = 'Halo, saya ingin tahu lebih lanjut.',
}: AutoReplyTemplateProps) {
  return (
    <Html lang="id">
      <Head>
        <Font
          fontFamily="DM Sans"
          fallbackFontFamily="Arial"
          webFont={{
            url: 'https://fonts.gstatic.com/s/dmsans/v14/rP2tp2ywxg089UriI5-g4vlH9VoD8CnA.woff2',
            format: 'woff2',
          }}
          fontWeight={400}
          fontStyle="normal"
        />
      </Head>
      <Preview>Pesan kamu sudah diterima — Aryandi Sulaksana</Preview>

      <Body style={body}>
        <Container style={container}>

          {/* Ticker */}
          <Section style={ticker}>
            <Text style={tickerText}>
              * Aryandi Sulaksana &nbsp;&nbsp; * Web Developer &nbsp;&nbsp; * Network Engineer &nbsp;&nbsp; * aryandisulaksana.my.id &nbsp;&nbsp; * Cikarang, Indonesia &nbsp;&nbsp;
            </Text>
          </Section>

          {/* Header */}
          <Section style={header}>
            <Text style={headerLabel}>Pesan diterima</Text>
            <Text style={headerTitle}>
              Terima kasih sudah{'\n'}menghubungi saya.
            </Text>
          </Section>

          {/* Body */}
          <Section style={bodySection}>
            <Text style={tag}>Auto-reply</Text>

            <Text style={bodyText}>
              Halo, <strong>{name}</strong> 👋
            </Text>

            <Text style={bodyText}>
              Pesan kamu sudah saya terima dengan baik. Saya akan segera meninjau
              dan merespons dalam <strong>1–2 hari kerja</strong>.
            </Text>

            <Text style={bodyText}>
              Berikut ringkasan pesan yang kamu kirimkan:
            </Text>

            {/* Summary box */}
            <Section style={summaryBox}>
              <Text style={summaryLabel}>Kebutuhan</Text>
              <Text style={summaryValue}>{kebutuhan}</Text>
              <Hr style={summaryDivider} />
              <Text style={summaryLabel}>Pesan</Text>
              <Text style={summaryMessage}>{message}</Text>
            </Section>

            <Hr style={divider} />

            <Text style={footerNote}>
              Email ini dikirim secara otomatis. Jika ada hal yang mendesak,
              kamu bisa langsung menghubungi saya melalui LinkedIn atau platform
              lainnya.
            </Text>
          </Section>

          {/* Footer */}
          <Section style={footer}>
            <table width="100%" cellPadding={0} cellSpacing={0}>
              <tr>
                <td>
                  <Text style={footerName}>Aryandi Sulaksana</Text>
                  <Text style={footerDomain}>aryandisulaksana.my.id</Text>
                </td>
                <td align="right" style={{ verticalAlign: 'middle' }}>
                  <Link href="https://linkedin.com/in/aryandisulaksana" style={footerLink}>LinkedIn</Link>
                  {' · '}
                  <Link href="https://github.com/aryandisulaksana" style={footerLink}>GitHub</Link>
                  {' · '}
                  <Link href="mailto:aryandi.sulaksana@gmail.com" style={footerLink}>Email</Link>
                </td>
              </tr>
            </table>
          </Section>

        </Container>
      </Body>
    </Html>
  )
}

const body: React.CSSProperties = {
  backgroundColor: '#f0ece4',
  fontFamily: "'DM Sans', Arial, sans-serif",
  margin: 0,
  padding: '32px 0',
}

const container: React.CSSProperties = {
  maxWidth: '600px',
  margin: '0 auto',
  backgroundColor: '#ffffff',
  borderRadius: '12px',
  overflow: 'hidden',
}

const ticker: React.CSSProperties = {
  backgroundColor: '#e8b84b',
  padding: '7px 16px',
}

const tickerText: React.CSSProperties = {
  fontSize: '11px',
  fontWeight: '500',
  color: '#1a3a1a',
  letterSpacing: '0.08em',
  textTransform: 'uppercase',
  margin: 0,
  whiteSpace: 'nowrap',
  overflow: 'hidden',
}

const header: React.CSSProperties = {
  backgroundColor: '#1a3a1a',
  padding: '36px 40px 28px',
}

const headerLabel: React.CSSProperties = {
  fontSize: '11px',
  letterSpacing: '0.12em',
  textTransform: 'uppercase',
  color: '#e8b84b',
  margin: '0 0 12px',
  opacity: 0.9,
}

const headerTitle: React.CSSProperties = {
  fontSize: '28px',
  fontWeight: '400',
  color: '#ffffff',
  margin: 0,
  lineHeight: '1.3',
  whiteSpace: 'pre-line',
}

const bodySection: React.CSSProperties = {
  padding: '36px 40px',
}

const tag: React.CSSProperties = {
  display: 'inline-block',
  backgroundColor: '#e8b84b',
  color: '#1a3a1a',
  fontSize: '11px',
  fontWeight: '500',
  letterSpacing: '0.06em',
  textTransform: 'uppercase',
  padding: '4px 10px',
  borderRadius: '4px',
  margin: '0 0 16px',
}

const bodyText: React.CSSProperties = {
  fontSize: '15px',
  color: '#333333',
  lineHeight: '1.75',
  margin: '0 0 16px',
}

const summaryBox: React.CSSProperties = {
  backgroundColor: '#f9f6ef',
  borderLeft: '3px solid #e8b84b',
  borderRadius: '0 8px 8px 0',
  padding: '16px 20px',
  margin: '0 0 28px',
}

const summaryLabel: React.CSSProperties = {
  fontSize: '11px',
  color: '#888888',
  textTransform: 'uppercase',
  letterSpacing: '0.08em',
  margin: '0 0 4px',
}

const summaryValue: React.CSSProperties = {
  fontSize: '14px',
  color: '#1a3a1a',
  fontWeight: '500',
  margin: '0 0 12px',
}

const summaryDivider: React.CSSProperties = {
  borderColor: '#e0d8c8',
  margin: '12px 0',
}

const summaryMessage: React.CSSProperties = {
  fontSize: '14px',
  color: '#444444',
  lineHeight: '1.6',
  margin: 0,
}

const divider: React.CSSProperties = {
  borderColor: '#e8b84b',
  opacity: 0.4,
  margin: '28px 0',
}

const footerNote: React.CSSProperties = {
  fontSize: '13px',
  color: '#888888',
  lineHeight: '1.7',
  margin: 0,
}

const footer: React.CSSProperties = {
  backgroundColor: '#f5f0e8',
  padding: '24px 40px',
  borderTop: '1px solid #e0d8c8',
}

const footerName: React.CSSProperties = {
  fontSize: '16px',
  color: '#1a3a1a',
  margin: '0 0 4px',
  fontWeight: '400',
}

const footerDomain: React.CSSProperties = {
  fontSize: '12px',
  color: '#888888',
  margin: 0,
  letterSpacing: '0.04em',
}

const footerLink: React.CSSProperties = {
  fontSize: '12px',
  color: '#1a3a1a',
  textDecoration: 'underline',
  textDecorationColor: '#e8b84b',
}
