import { profile } from '../data/profile.js'

export default function Footer() {
  return (
    <footer className="border-t border-white/5">
      <div className="mx-auto max-w-content px-5 sm:px-8 py-8 flex items-center justify-center text-sm text-slate-500">
        <p>© {new Date().getFullYear()} {profile.name}. All rights reserved.</p>
      </div>
    </footer>
  )
}
