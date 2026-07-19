export default function Navbar() {
  return <div className="px-12">
    <div className="flex justify-between items-center text-lg/8 font-thin w-full h-20 p-4 rounded-b-xl bg-black text-white" >
      <div>Home</div>
      <div className="flex gap-4">
        <div>Projects</div>
        <div>Blog</div>
        <div>Resume</div>
      </div>
    </div>
  </div>
}