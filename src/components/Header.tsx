import { Helmet } from 'react-helmet-async'
import CompanyIcon from "@/assets/images/icon/company.png";

const Header = ({ title }: { title: string }) => {
  return (
    <Helmet>
      <meta charSet="utf-8" />
      <title>{title} | {import.meta.env.VITE_APP_NAME}</title>
      <meta
        name="description"
        content="Platform Learning Management System terbaik untuk mendukung proses belajar online dengan materi berkualitas dan instruktur profesional."
      />
      <meta
        name="keywords"
        content="Learning Management System, LMS, kursus online, pendidikan, e-learning, pembelajaran online, belajar digital, pelatihan, sertifikasi"
      />
      <meta name="author" content={`Tim ${import.meta.env.VITE_APP_NAME}`} />
      <meta name="viewport" content="width=device-width, initial-scale=1.0" />
      <meta property="og:title" content={`${title} | ${import.meta.env.VITE_APP_NAME}`} />
      <meta
        property="og:description"
        content="Gabung bersama kami di platform Learning Management System terbaik, dan tingkatkan keterampilan Anda dari mana saja."
      />
      <meta property="og:type" content="website" />
      <meta property="og:url" content={import.meta.env.VITE_APP_URL || "https://example.com/"} />
      <meta
        property="og:image"
        content={`${import.meta.env.VITE_APP_URL || "https://example.com/"}/images/thumbnail.jpg`}
      />
      <link rel="canonical" href={import.meta.env.VITE_APP_URL || "https://example.com/"} />
      <link rel="icon" href={CompanyIcon} />
    </Helmet>
  )
}

export default Header
