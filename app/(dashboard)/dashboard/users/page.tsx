import Link from "next/link"

const page = () => {
  return (
    <div>
      <h1>User details</h1>

      <ul>
        <li><Link href="/dashboard/users/1">1.is is an interview prep app for </Link></li>
        <li><Link href="/dashboard/users/2">2. provides resources and practice</Link></li>
        <li><Link href="/dashboard/users/3">3. ilt with Next.js and TypeScript.</Link></li>     
      </ul>
    </div>
  )
}

export default page
