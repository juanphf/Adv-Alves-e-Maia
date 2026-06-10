import Hero from '../components/sections/Hero';
import Sobre from '../components/sections/Sobre';
import AreasPreview from '../components/sections/AreasPreview';
import Diferenciais from '../components/sections/Diferenciais';
import Feedbacks from '../components/sections/Feedbacks';
import Contato from '../components/sections/Contato';

export default function Home() {
  return (
    <>
      <Hero />
      <Sobre />
      <AreasPreview />
      <Feedbacks />
      <Diferenciais />
      <Contato />
    </>
  );
}