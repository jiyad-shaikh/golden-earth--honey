import ShopHero from '../components/shop/ShopHero.jsx';
import ShopShowroom from '../components/showcase/ShopShowroom.jsx';
import ProductCollection from '../components/shop/ProductCollection.jsx';
import HoneyDiscoveryQuiz from '../components/shop/HoneyDiscoveryQuiz.jsx';
import TastingCollectionBuilder from '../components/shop/TastingCollectionBuilder.jsx';
import GoldenThread from '../components/shop/GoldenThread.jsx';

export default function Shop() {
  return (
    <>
      <ShopHero />
      <ShopShowroom />
      <div className="relative">
        <ProductCollection />
        <HoneyDiscoveryQuiz />
        <TastingCollectionBuilder />
        <GoldenThread /> {/* after the sections so it paints over their backgrounds, under their content */}
      </div>
    </>
  );
}
