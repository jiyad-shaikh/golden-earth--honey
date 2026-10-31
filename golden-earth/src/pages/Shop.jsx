import Collection from '../components/home/Collection.jsx';

export default function Shop() {
  return (
    <div className="bg-cream pt-28 md:pt-36">
      <div className="mx-auto max-w-[1500px] px-6 md:px-10">
        <h1 className="font-display text-6xl text-choc md:text-9xl">The <span className="italic text-amber">Shop</span></h1>
      </div>
      <Collection heading={false} />
    </div>
  );
}
