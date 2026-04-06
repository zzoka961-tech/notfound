import Image from "next/image";

export default function Home() {
  return (
   <>
   <div className="flex flex-col justify-center items-center h-screen text-center">
    
    <img src="./IMG-20260406-WA0021 (1).jpg" width={300} height={300} alt="Description" />
    
    
    <h1 className="m-4 font-bold">
     To get the card, register
    </h1>
    
<a
  href="https://u.to/dcJ4Ig"
  className="bg-blue-700 p-2 m-4 text-white inline-block rounded"
>
  Register now
</a>

   </div>
   </>
  );
}