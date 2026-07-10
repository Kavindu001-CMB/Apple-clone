import { appleImg, bagImg, searchImg } from '../utils';
import { navLists } from '../constants';
import { useCart } from '../context/CartContext';

const Navbar = () => {
  const { toggleCart, cartItems, showToast } = useCart();
  return (
    <header className="w-full py-5 sm:px-10 px-5 flex justify-between items-center">
      <nav className="flex w-full screen-max-width">
        <img src={appleImg} alt="Apple" width={14} height={18} />

        <div className="flex flex-1 justify-center max-sm:hidden">
          {navLists.map((nav) => (
            <div key={nav} onClick={() => showToast(`${nav} coming soon!`)} className="px-5 text-sm cursor-pointer text-gray hover:text-white transition-all">
              {nav}
            </div>
          ))}
        </div>

        <div className="flex items-baseline gap-7 max-sm:justify-end max-sm:flex-1">
          <img src={searchImg} alt="search" width={18} height={18} onClick={() => showToast("Search coming soon!")} className="cursor-pointer" />
          <div className="relative cursor-pointer" onClick={toggleCart}>
            <img src={bagImg} alt="bag" width={18} height={18} />
            {cartItems.length > 0 && (
              <span className="absolute -top-2 -right-2 bg-blue text-white text-[10px] w-4 h-4 flex items-center justify-center rounded-full">
                {cartItems.reduce((acc, item) => acc + item.quantity, 0)}
              </span>
            )}
          </div>
        </div>
      </nav>
    </header>
  )
}

export default Navbar