// NavBar.tsx
export default function NavBar() {
  return (
    <nav className="flex items-center justify-between px-6 py-5 bg-white border-b border-gray-100">
      <h1 className="font-sans text-lg! font-semibold text-blue-500 ml-16 w-auto">
        InboxFlow
      </h1>
      <button className="px-5 py-2.5 text-2sm font-medium text-gray-600 hover:text-gray-800 transition mr-16">
        Sign in
      </button>
    </nav>
  );
}
