'use client'

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Header() {
  const pathname = usePathname();

  return (
    <header style={{
      backgroundColor: "#ADFF2F",
      padding: "20px",
      textAlign: "center",
      fontSize: "24px"
    }}>
      <h1>Мое первое приложение</h1>
    

<nav style={{ marginTop: '5px' }}>
{/* ССЫЛКА НА ГЛАВНУЮ */}
<Link
href="/localhost:3000/home"
style={{
margin: '0 20px',
color: pathname === '/' ? 'yellow' : 'white',
textDecoration: 'none',
fontSize: '18px'
}}
>
Главная
</Link>

{/* ССЫЛКА НА "О НАС" */}
<Link
href="/about"
style={{
margin: '0 20px',
color: pathname === '/about' ? 'yellow' : 'white',
textDecoration: 'none',
fontSize: '18px'
}}
>
О нас
</Link>
</nav>
</header>
);
}