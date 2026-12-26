import vorstand from '@/data/vorstand.yaml'
import Image from 'next/image'

const NameTag = ({ fullname, position }: { fullname: string; position: string }) => (
  <div className="flex flex-col justify-center m-4">
    <div className="text-black-300">{position}</div>
    <div className="font-bold text-xl">{fullname}</div>
  </div>
)

export default function VorstandPage() {
  return (
    <>
      <h3 className="text-2xl h-10 text-oxford-blue-200 uppercase tracking-widest font-bold opacity-0 animate-blend-in animation-delay-1000">
        Vorstand
      </h3>
      <div className="bg-black-950 bg-opacity-70 m-10 flex flex-col justify-center items-center rounded-xl pb-10">
        <div>
          <Image
            src="/images/people/vorstand_2_female_1_male_md.png"
            className="border-b-2 border-white"
            alt="Vorstand"
            width={700}
            height={300}
          />
        </div>
        <div className="relative flex flex-wrap justify-center items-center font-poppins mx-0 lg:mx-10 xl:mx-20 2xl:mx-48 opacity-0 animate-blend-in animation-delay-1000">
          {vorstand.map((t, i) => (
            <NameTag fullname={t.name} position={t.position} key={i} />
          ))}
        </div>
      </div>
    </>
  )
}
