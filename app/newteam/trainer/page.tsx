import TrainerCard from '@/components/visuals/cards'
import trainer from '@/data/trainer.yaml'
import styles from '../page.module.css'

export default function TrainerPage() {
  return (
    <>
      <h3 className="text-2xl h-10 text-oxford-blue-200 uppercase tracking-widest font-bold opacity-0 animate-blend-in animation-delay-1000">
        Trainerinnen
      </h3>
      <div
        className={`${styles.container} relative flex flex-wrap justify-center font-poppins mx-0 lg:mx-10 xl:mx-20 2xl:mx-48 opacity-0 animate-blend-in-flex animation-delay-1000`}
      >
        {trainer.map((t, i) => (
          <TrainerCard {...t} key={i} />
        ))}
      </div>
    </>
  )
}
