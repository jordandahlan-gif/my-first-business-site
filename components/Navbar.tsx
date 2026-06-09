export default function Navbar() {
  return (
    <nav className="bg-white border-b">
      <div className="mx-auto max-w-6xl px-6 py-4 flex justify-between">
        <h2 className="font-bold text-xl">GreenLeaf</h2>

        <div className="space-x-6">
          <a href="#home">Home</a>
          <a href="#services">Services</a>
          <a href="#about">About</a>
          <a href="#contact">Contact</a>
        </div>
      </div>
    </nav>
  );
}