import { FaHome, FaHamburger, FaHeart, FaHistory, FaCog } from "react-icons/fa";

function Home() {
  return (
    <div className="flex bg-gray-100 min-h-screen">

      {/* Sidebar */}
      <div className="w-64 bg-white shadow-lg p-6">

        <h1 className="text-2xl font-bold mb-10">
          GoMeal<span className="text-yellow-500">.</span>
        </h1>

        <ul className="space-y-6 text-gray-600">

          <li className="flex items-center gap-3 text-yellow-500 font-semibold cursor-pointer">
            <FaHome /> Dashboard
          </li>

          <li className="flex items-center gap-3 cursor-pointer">
            <FaHamburger /> Food Order
          </li>

          <li className="flex items-center gap-3 cursor-pointer">
            <FaHeart /> Favorite
          </li>

          <li className="flex items-center gap-3 cursor-pointer">
            <FaHistory /> Order History
          </li>

          <li className="flex items-center gap-3 cursor-pointer">
            <FaCog /> Settings
          </li>

        </ul>

      </div>

      {/* Main Content */}
      <div className="flex-1 p-8">

        {/* Header */}
        <div className="flex justify-between items-center mb-6">

          <h2 className="text-2xl font-semibold">
            Hello, Shivam
          </h2>

          <input
            type="text"
            placeholder="What do you want eat today..."
            className="border p-2 rounded w-80"
          />

        </div>

      <div className="relative mt-6 overflow-hidden rounded-xl shadow-lg ">

  <img
    src="https://png.pngtree.com/thumb_back/fw800/background/20230516/pngtree-various-different-types-of-chinese-food-on-a-table-image_2547700.jpg"
    alt="Food Advertisement"
    className="w-full h-52 object-cover"
  />

  <div className="absolute inset-0 bg-black/40 flex flex-col justify-center items-start p-6 text-white">
    <h2 className="text-xl font-bold">Get 20% Off</h2>
    <p className="text-sm">On your first food order</p>

    <button className="mt-3 bg-yellow-500 px-4 py-1 rounded text-sm">
      Order Now
    </button>
  </div>

</div>

        {/* Category Section */}
      <h3 className="text-lg font-semibold mb-4">
  Category
</h3>

<div className="grid grid-cols-6 gap-4 mb-8">

  {[
    {
      name: "Bakery",
      img: "https://png.pngtree.com/background/20230519/original/pngtree-chocolate-cakes-hd-wallpaper-580p-picture-image_2655120.jpg"
    },
    {
      name: "Burger",
      img: "https://static.vecteezy.com/system/resources/previews/030/683/548/non_2x/burgers-high-quality-4k-hdr-free-photo.jpg"
    },
    {
      name: "Beverage",
      img: "https://tse1.mm.bing.net/th/id/OIP.057Pl2NBdJGk6zL9JW1qJgHaE7?pid=Api&P=0&h=180"
    },
    {
      name: "Chicken",
      img: "https://tse2.mm.bing.net/th/id/OIP.Lpd7FqkvwNFgFe8lfst1QwHaEK?pid=Api&P=0&h=180"
    },
    {
      name: "Pizza",
      img: "https://static.vecteezy.com/system/resources/previews/016/117/081/non_2x/pepperoni-pizza-with-a-slice-taken-out-with-cheese-pull-photo.jpg"
    },
    {
      name: "Seafood",
      img: "https://tse4.mm.bing.net/th/id/OIP.cKlgfp_g9Zy8x_JLL7aVzgHaHa?pid=Api&P=0&h=180"
    }
  ].map((item) => (

    <div
      key={item.name}
      className="bg-white rounded-lg p-4 text-center shadow hover:shadow-lg cursor-pointer transition"
    >

      <img
        src={item.img}
        alt={item.name}
        className="w-12 h-12 mx-auto mb-2 object-cover rounded-full"
      />

      <p className="text-sm font-medium">
        {item.name}
      </p>

    </div>

  ))}

</div>

        {/* Popular Dishes */}
        <h3 className="text-lg font-semibold mb-4">
  Popular Dishes
</h3>

<div className="grid grid-cols-3 gap-6">

  {[
    {
      name: "Fish Burger",
      price: "$5.59",
      img: "https://thumbs.dreamstime.com/b/crispy-fish-burger-zesty-tartar-sauce-278889964.jpg"
    },
    {
      name: "Beef Burger",
      price: "$5.59",
      img: "https://tse2.mm.bing.net/th/id/OIP.TcRa_78fxx-67E_YopDkMgHaHc?pid=Api&P=0&h=180"
    },
    {
      name: "Cheese Burger",
      price: "$5.59",
      img: "https://img.freepik.com/premium-photo/cheese-burger_445983-1806.jpg"
    }
  ].map((food, index) => (

    <div key={index} className="bg-white rounded-xl p-6 shadow hover:shadow-lg transition">

      <img
        src={food.img}
        alt={food.name}
        className="rounded-lg mb-3 w-full h-50 object-cover"
      />

      <h4 className="font-semibold">
        {food.name}
      </h4>

      <p className="text-yellow-500 font-bold">
        {food.price}
      </p>

      <button className="bg-yellow-500 text-white px-4 py-1 rounded mt-2 hover:bg-yellow-600">
        +
      </button>

    </div>

  ))}

</div>
      </div>

      {/* Right Order Panel */}
      <div className="w-72 bg-white shadow-lg p-6">

        <h3 className="font-semibold mb-4">
          Your Balance
        </h3>

        <div className="bg-yellow-400 p-4 rounded-lg mb-6">
          <p className="text-xl font-bold">$12.00</p>
        </div>

        <h3 className="font-semibold mb-4">
          Order Menu
        </h3>

        <div className="space-y-4 text-sm">

          <div className="flex justify-between">
            <span>Pepperoni Pizza</span>
            <span>$5.59</span>
          </div>

          <div className="flex justify-between">
            <span>Cheese Burger</span>
            <span>$5.59</span>
          </div>

          <div className="flex justify-between">
            <span>Vegan Pizza</span>
            <span>$5.59</span>
          </div>

        </div>

      </div>

    </div>
  );
}

export default Home;