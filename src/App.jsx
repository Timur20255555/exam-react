import React, { useState } from "react";
import "./App.css";
import logo from "./assets/imgs/logo.png";
import kalonka from "./assets/imgs/kalonka.png";
import Login from "./Login.jsx";
import rasm1 from "./assets/imgs/rasm1.png";
import rasm2 from "./assets/imgs/rasm2.png";
import rasm3 from "./assets/imgs/rasm3.png";
import logo1 from "./assets/imgs/logo1.png";
import mag from "./assets/imgs/mag.png";
import kopter from "./assets/imgs/kopter.png";
import phone from "./assets/imgs/phone.png";
import rasm4 from "./assets/imgs/rasm4.png";
import kalonka1 from "./assets/imgs/kalonka1.png";
import naushniki from "./assets/imgs/naushniki.png";
import dron from "./assets/imgs/dron.png";
import kamera from "./assets/imgs/kamera.svg";
import oybek from "./assets/imgs/oybek.png";
import mishka from "./assets/imgs/mishka.png";
import klava from "./assets/imgs/klava.png";
import laptop from "./assets/imgs/laptop.png";
import vertolet from "./assets/imgs/vertolet.png";

function App() {
  const [isOpen, setIsOpen] = useState(false);

  // Массив товаров с сохранёнными картинками и данными из твоего кода
  const popularProducts = [
    {
      id: 1,
      tag: "Get up to 10% off Today Only!",
      title: "Apple Magic Mouse",
      img: mishka,
      price: "$ 249.99",
      oldPrice: "$ 249.99",
      rating: 5,
      hasColors: true,
    },
    {
      id: 2,
      tag: "Get up to 20% off Today Only!",
      title: "Black iPhone Speaker",
      img: kalonka1,
      price: "$ 249.99",
      oldPrice: "$ 249.99",
      rating: 5,
      hasColors: false,
    },
    {
      id: 3,
      tag: "Get up to 50% off Today Only!",
      title: "iOS Keyboard",
      img: klava,
      price: "$ 249.99",
      oldPrice: "$ 249.99",
      rating: 4,
      hasColors: false,
    },
    {
      id: 4,
      tag: "Get up to 50% off Today Only!",
      title: "Mackbook Pro",
      img: laptop,
      price: "$ 2049.99",
      oldPrice: "$ 249.99",
      rating: 4,
      hasColors: false,
    },
    {
      id: 5,
      tag: "Get up to 50% off Today Only!",
      title: "Black Headphone",
      img: naushniki,
      price: "$ 249.99",
      oldPrice: "$ 249.99",
      rating: 4,
      hasColors: false,
    },
    {
      id: 6,
      tag: "Get up to 50% off Today Only!",
      title: "iPhone Speaker",
      img: vertolet,
      price: "$ 249.99",
      oldPrice: "$ 249.99",
      rating: 4,
      hasColors: false,
    },
  ];

  return (
    <div className="min-h-screen bg-white flex flex-col justify-between">
      <div>
        <header className="w-full bg-white border-b border-gray-200">
          <div className="max-w-[1140px] mx-auto px-4 py-4 flex items-center justify-between">
            <div className="flex items-center min-w-[150px]">
              <img
                src={logo}
                alt="Logo"
                className="h-8 w-auto object-contain"
              />
            </div>

            <nav>
              <ul className="flex items-center gap-8 list-none m-0 p-0">
                <li>
                  <a
                    href="#"
                    className="flex items-center gap-1.5 text-sm font-semibold tracking-wider text-gray-800 transition-colors hover:text-red-500"
                  >
                    HOME
                    <i className="fa-solid fa-chevron-down text-[10px] text-gray-500"></i>
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="flex items-center gap-1.5 text-sm font-semibold tracking-wider text-gray-800 transition-colors hover:text-red-500"
                  >
                    ABOUT
                    <i className="fa-solid fa-chevron-down text-[10px] text-gray-500"></i>
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="flex items-center gap-1.5 text-sm font-semibold tracking-wider text-gray-800 transition-colors hover:text-red-500"
                  >
                    PRODUCT
                    <i className="fa-solid fa-chevron-down text-[10px] text-gray-500"></i>
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="flex items-center gap-1.5 text-sm font-semibold tracking-wider text-gray-800 transition-colors hover:text-red-500"
                  >
                    BLOG
                    <i className="fa-solid fa-chevron-down text-[10px] text-gray-500"></i>
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="flex items-center gap-1.5 text-sm font-semibold tracking-wider text-gray-800 transition-colors hover:text-red-500"
                  >
                    SHOP
                    <i className="fa-solid fa-chevron-down text-[10px] text-gray-500"></i>
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="flex items-center gap-1.5 text-sm font-semibold tracking-wider text-gray-800 transition-colors hover:text-red-500"
                  >
                    CONTACT US
                  </a>
                </li>
              </ul>
            </nav>

            <div className="flex items-center gap-5">
              <button
                type="button"
                aria-label="Search"
                className="text-gray-800 text-lg transition-colors bg-transparent border-0 cursor-pointer p-0 hover:text-red-500"
              >
                <i className="fa-solid fa-magnifying-glass"></i>
              </button>

              <div className="relative flex items-center">
                <button
                  type="button"
                  aria-label="Cart"
                  className="text-gray-800 text-lg transition-colors bg-transparent border-0 cursor-pointer p-0 hover:text-red-500"
                >
                  <i className="fa-solid fa-cart-shopping"></i>
                </button>
              </div>

              <button
                type="button"
                aria-label="Profile"
                onClick={() => setIsOpen(true)}
                className="w-10 h-10 rounded-full bg-cyan-50 text-gray-800 flex items-center justify-center text-lg transition-colors border-0 cursor-pointer hover:bg-cyan-100 hover:text-red-500"
              >
                <i className="fa-regular fa-user"></i>
              </button>
            </div>
          </div>
        </header>

        <main className="bg-white">
          <div className="max-w-[1140px] mx-auto px-4 grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
            <section className="w-full bg-[#ffffff]">
              <div className="container mx-auto px-6 md:px-12 py-16 md:py-24 flex items-center">
                <div className="max-w-xl">
                  <p className="text-red-400 tracking-widest text-sm font-semibold mb-4">
                    FAVORITE BRANDS
                  </p>

                  <h1 className="text-4xl md:text-5xl font-bold leading-tight mb-2">
                    <span className="bg-blue-100 text-blue-900 px-2">
                      An exciting place
                    </span>
                  </h1>
                  <h2 className="text-4xl md:text-5xl font-bold text-gray-800 leading-tight mb-6">
                    for the whole family to shop.
                  </h2>

                  <p className="text-gray-500 mb-8 max-w-md">
                    The standard chunk of Lorem Ipsum used since the 1500s is
                    reproduced below for those interested.
                  </p>

                  <div className="flex items-center gap-4">
                    <button className="bg-blue-700 hover:bg-blue-800 text-white font-semibold tracking-wide px-8 py-4 transition-colors cursor-pointer">
                      SHOP NOW
                    </button>

                    <div className="flex items-baseline gap-2">
                      <span className="text-2xl font-semibold text-gray-900">
                        $ 249.99
                      </span>
                      <span className="text-gray-400 line-through">
                        $ 249.99
                      </span>
                    </div>
                  </div>
                </div>

                <div className="flex-1 hidden md:block">
                  <img
                    src="https://frankfurt.apollo.olxcdn.com/v1/files/xeagjeo6ipxp-UZ/image;s=1000x1000"
                    alt=""
                  />
                </div>
              </div>
            </section>

            <section>
              <div>
                <img src={kalonka} alt="" />
              </div>
            </section>
          </div>

          <section className="max-w-[1140px] mx-auto px-4 mt-12">
            <div className="flex items-center justify-center gap-[84px] w-full flex-wrap">
              <img src={rasm1} alt="" />
              <img src={rasm2} alt="" />
              <img src={rasm3} alt="" />
              <img src={rasm4} alt="" />
            </div>
          </section>

          <section className="max-w-[1140px] mx-auto px-4 my-12">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="border border-gray-100 rounded-lg p-6 flex flex-col sm:flex-row items-center gap-6 bg-white shadow-sm">
                <div className="relative w-full sm:w-[262px] h-[248px] bg-[#fbfbfb] border border-gray-100 flex items-center justify-center p-4 flex-shrink-0">
                  <button
                    type="button"
                    aria-label="Add to cart"
                    className="absolute -top-4 -right-4 w-9 h-9 rounded-full border border-gray-100 flex items-center justify-center text-gray-700 hover:bg-gray-50 transition-colors bg-white shadow-md z-10 cursor-pointer"
                  >
                    <i className="fa-solid fa-cart-shopping text-xs"></i>
                  </button>

                  <img
                    src={kalonka1}
                    alt=""
                    className="max-h-full max-w-full object-contain"
                  />
                </div>

                <div className="flex flex-col justify-center">
                  <h3 className="text-xl font-bold text-gray-900 mb-3">
                    Always in style!
                  </h3>

                  <p className="text-xs text-gray-400 mb-6 leading-relaxed">
                    The standard chunk of Lorem Ipsum below for those
                    interested. The standard chunk of for those interested.
                  </p>

                  <div className="flex items-baseline gap-2 mb-3">
                    <span className="text-lg font-bold text-gray-900">
                      $ 249.99
                    </span>
                    <span className="text-xs text-gray-400 line-through">
                      / $ 249.99
                    </span>
                  </div>

                  <div className="flex items-center gap-1 text-red-500 text-xs">
                    <i className="fa-solid fa-star"></i>
                    <i className="fa-solid fa-star"></i>
                    <i className="fa-solid fa-star"></i>
                    <i className="fa-solid fa-star"></i>
                    <i className="fa-solid fa-star text-gray-200"></i>
                  </div>
                </div>
              </div>

              <div className="border border-gray-100 rounded-lg p-6 flex flex-col sm:flex-row items-center gap-6 bg-white shadow-sm">
                <div className="relative w-full sm:w-[262px] h-[248px] bg-[#fbfbfb] border border-gray-100 flex items-center justify-center p-4 flex-shrink-0">
                  <button
                    type="button"
                    aria-label="Add to cart"
                    className="absolute -top-4 -right-4 w-9 h-9 rounded-full border border-gray-100 flex items-center justify-center text-gray-700 hover:bg-gray-50 transition-colors bg-white shadow-md z-10 cursor-pointer"
                  >
                    <i className="fa-solid fa-cart-shopping text-xs"></i>
                  </button>

                  <img
                    src={naushniki}
                    alt=""
                    className="max-h-full max-w-full object-contain"
                  />
                </div>

                <div className="flex flex-col justify-center">
                  <h3 className="text-xl font-bold text-gray-900 mb-3">
                    Always in style!
                  </h3>

                  <p className="text-xs text-gray-400 mb-6 leading-relaxed">
                    The standard chunk of Lorem Ipsum below for those
                    interested. The standard chunk of for those interested.
                  </p>

                  <div className="flex items-baseline gap-2 mb-3">
                    <span className="text-lg font-bold text-gray-900">
                      $ 249.99
                    </span>
                    <span className="text-xs text-gray-400 line-through">
                      / $ 249.99
                    </span>
                  </div>

                  <div className="flex items-center gap-1 text-red-500 text-xs">
                    <i className="fa-solid fa-star"></i>
                    <i className="fa-solid fa-star"></i>
                    <i className="fa-solid fa-star"></i>
                    <i className="fa-solid fa-star"></i>
                    <i className="fa-solid fa-star text-gray-200"></i>
                  </div>
                </div>
              </div>
            </div>
          </section>

          <section className="max-w-[1140px] mx-auto px-4 my-12">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div
                style={{
                  background:
                    "linear-gradient(257.26deg, #008BF0 -13.2%, #D943C9 130.95%)",
                }}
                className="rounded-lg p-8 md:p-10 text-white relative overflow-hidden flex items-center justify-between min-h-[220px]"
              >
                <div className="z-10 max-w-[60%] flex flex-col items-start">
                  <p className="text-xs uppercase tracking-wider text-white/80 font-medium mb-2">
                    GET UP TO 20% OFF TODAY ONLY!
                  </p>

                  <h2 className="text-2xl lg:text-3xl font-extrabold uppercase leading-tight mb-6">
                    THE 4K HDR COMPACT DRONE
                  </h2>

                  <a
                    href="#"
                    className="text-xs font-semibold uppercase tracking-wider text-white hover:underline underline-offset-4"
                  >
                    SHOW NOW
                  </a>
                </div>

                <div className="absolute right-0 top-1/2 -translate-y-1/2 w-[45%] h-full flex items-center justify-center p-2">
                  <img
                    src={dron}
                    alt="Drone"
                    className="max-h-full max-w-full object-contain"
                  />
                </div>
              </div>

              <div
                style={{
                  background:
                    "linear-gradient(257.26deg, #008BF0 -13.2%, #D943C9 130.95%)",
                }}
                className="rounded-lg p-8 md:p-10 text-white relative overflow-hidden flex items-center justify-between min-h-[220px]"
              >
                <div className="z-10 max-w-[60%] flex flex-col items-start">
                  <p className="text-xs uppercase tracking-wider text-white/80 font-medium mb-2">
                    GET UP TO 30% OFF TODAY ONLY!
                  </p>

                  <h2 className="text-2xl lg:text-3xl font-extrabold uppercase leading-tight mb-6">
                    THE 4K HDR COMPACT Camera
                  </h2>

                  <a
                    href="#"
                    className="text-xs font-semibold uppercase tracking-wider text-white hover:underline underline-offset-4"
                  >
                    SHOW NOW
                  </a>
                </div>

                <div className="absolute right-0 top-1/2 -translate-y-1/2 w-[45%] h-full flex items-center justify-center p-2">
                  <img
                    src={kamera}
                    alt="Camera"
                    className="max-h-full max-w-full object-contain"
                  />
                </div>
              </div>
            </div>
          </section>

          <section className="bg-[#F4F9FC] py-16 md:py-24 my-12 overflow-hidden">
            <div className="max-w-[1140px] mx-auto px-4 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
              <div className="flex justify-center md:justify-start">
                <img
                  src={oybek}
                  alt="About Products"
                  className="w-full max-w-[480px] h-auto object-contain"
                />
              </div>

              <div className="flex flex-col items-start">
                <p className="text-xs uppercase tracking-widest text-red-400 font-bold mb-2">
                  ABOUT PRODUCTS
                </p>

                <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-6">
                  About For Products
                </h2>

                <p className="text-sm text-gray-500 leading-relaxed mb-4">
                  There are many variations of passages of Lorem Ipsum
                  available, but the majority have suffered alteration in some
                  form, by injected humour, or randomised words which don't look
                  even slightly have suffered believable.
                </p>

                <p className="text-sm text-gray-500 leading-relaxed mb-8">
                  If you are going to use a passage of Lorem Ipsum, you need to
                  be sure there isn't anything embarrassing hidden in the middle
                  of text.
                </p>

                <ul className="flex flex-col gap-4 p-0 m-0 list-none">
                  <li className="flex items-start gap-3 text-xs md:text-sm font-semibold text-gray-800">
                    <i className="fa-solid fa-circle-check text-[#008BF0] text-base mt-0.5"></i>
                    <span>
                      There are many variations of passages of Lorem Ipsum
                    </span>
                  </li>
                  <li className="flex items-start gap-3 text-xs md:text-sm font-semibold text-gray-800">
                    <i className="fa-solid fa-circle-check text-[#008BF0] text-base mt-0.5"></i>
                    <span>
                      There are many variations of passages of Lorem
                      Embarrassing middle of text.
                    </span>
                  </li>
                  <li className="flex items-start gap-3 text-xs md:text-sm font-semibold text-gray-800">
                    <i className="fa-solid fa-circle-check text-[#008BF0] text-base mt-0.5"></i>
                    <span>
                      There are many variations of passages of Lorem Ipsum
                    </span>
                  </li>
                  <li className="flex items-start gap-3 text-xs md:text-sm font-semibold text-gray-800">
                    <i className="fa-solid fa-circle-check text-[#008BF0] text-base mt-0.5"></i>
                    <span>There are many variations of passages.</span>
                  </li>
                  <li className="flex items-start gap-3 text-xs md:text-sm font-semibold text-gray-800">
                    <i className="fa-solid fa-circle-check text-[#008BF0] text-base mt-0.5"></i>
                    <span>There are many variations of passages.</span>
                  </li>
                </ul>
              </div>
            </div>
          </section>

          <section className="max-w-[1140px] mx-auto px-4 my-16">
            <div className="text-center mb-10">
              <p className="text-xs uppercase tracking-widest text-red-400 font-bold mb-2">
                NEW PRODUCTS
              </p>
              <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-6">
                Popular Products
              </h2>

              <div className="flex items-center justify-center gap-6 text-xs font-bold tracking-wider uppercase flex-wrap">
                <button className="text-red-400 border-b-2 border-red-400 pb-1 cursor-pointer">
                  RECENT ARRIVAL
                </button>
                <button className="text-gray-400 hover:text-gray-800 transition-colors cursor-pointer">
                  BEST SELLERS
                </button>
                <button className="text-gray-400 hover:text-gray-800 transition-colors cursor-pointer">
                  SPECIAL OFFERS
                </button>
                <button className="text-gray-400 hover:text-gray-800 transition-colors cursor-pointer">
                  FEATURED IN
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {popularProducts.map((product) => (
                <div
                  key={product.id}
                  className="group relative border border-gray-100 rounded-lg p-6 flex flex-col justify-between bg-white hover:shadow-xl transition-all duration-300 overflow-hidden"
                >
                  <span className="text-[11px] text-gray-400 font-medium block mb-2">
                    {product.tag}
                  </span>

                  <div className="h-[200px] flex items-center justify-center my-2">
                    <img
                      src={product.img}
                      alt={product.title}
                      className="max-h-full max-w-full object-contain transition-transform duration-300 group-hover:scale-105"
                    />
                  </div>

                  <div className="mt-4">
                    <h3 className="text-base font-bold text-gray-900 mb-1 group-hover:hidden transition-all">
                      {product.title}
                    </h3>

                    <div className="hidden group-hover:flex items-center justify-around text-gray-600 border-b border-gray-200 pb-2 mb-2 transition-all">
                      <button className="hover:text-red-500 transition-colors p-1 cursor-pointer">
                        <i className="fa-solid fa-cart-shopping"></i>
                      </button>
                      <button className="hover:text-red-500 transition-colors p-1 cursor-pointer">
                        <i className="fa-solid fa-magnifying-glass"></i>
                      </button>
                      <button className="hover:text-red-500 transition-colors p-1 cursor-pointer">
                        <i className="fa-regular fa-heart"></i>
                      </button>
                      <button className="hover:text-red-500 transition-colors p-1 cursor-pointer">
                        <i className="fa-solid fa-rotate"></i>
                      </button>
                    </div>

                    <div className="flex items-center justify-between">
                      <div>
                        <div className="flex items-baseline gap-1">
                          <span className="text-xs font-bold text-gray-900">
                            {product.price}
                          </span>
                          <span className="text-[10px] text-gray-400 line-through">
                            / {product.oldPrice}
                          </span>
                        </div>

                        <div className="flex items-center gap-0.5 text-red-500 text-[10px] mt-1">
                          {[...Array(5)].map((_, i) => (
                            <i
                              key={i}
                              className={`fa-solid fa-star ${
                                i < product.rating
                                  ? "text-red-500"
                                  : "text-gray-200"
                              }`}
                            ></i>
                          ))}
                        </div>
                      </div>

                      <div className="hidden group-hover:flex items-center gap-1.5">
                        <span className="w-3.5 h-3.5 rounded-full bg-cyan-200 ring-2 ring-cyan-400 cursor-pointer"></span>
                        <span className="w-3.5 h-3.5 rounded-full bg-black cursor-pointer"></span>
                        <span className="w-3.5 h-3.5 rounded-full bg-blue-600 cursor-pointer"></span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-12 text-center">
              <button className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-widest text-gray-800 hover:text-red-400 transition-colors cursor-pointer">
                <span>VIEW ALL</span>
                <i className="fa-solid fa-arrow-right-long text-sm"></i>
              </button>
            </div>
          </section>

          <section className="max-w-[1140px] mx-auto px-4 my-20">
            <div className="text-center mb-12">
              <p className="text-xs uppercase tracking-widest text-red-400 font-bold mb-2">
                NEW SHOP
              </p>
              <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-3">
                An enormous storehouse of facts
              </h2>
              <p className="text-xs text-gray-400 max-w-lg mx-auto">
                The standard chunk of Lorem Ipsum used since the 1500s is
                reproduced below for those interested.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
              <div className="flex flex-col gap-6">
                <div className="group relative border border-gray-100 rounded-lg p-6 bg-white hover:shadow-xl transition-all duration-300 flex flex-col justify-between min-h-[300px]">
                  <div className="flex justify-between items-start">
                    <div>
                      <div className="flex items-baseline gap-1">
                        <span className="text-xs font-bold text-gray-900">
                          $ 249.99
                        </span>
                        <span className="text-[10px] text-gray-400 line-through">
                          / $ 249.99
                        </span>
                      </div>
                      <div className="flex items-center gap-0.5 text-red-500 text-[10px] mt-1">
                        <i className="fa-solid fa-star"></i>
                        <i className="fa-solid fa-star"></i>
                        <i className="fa-solid fa-star"></i>
                        <i className="fa-solid fa-star"></i>
                        <i className="fa-solid fa-star text-gray-200"></i>
                      </div>
                    </div>
                  </div>

                  <div className="h-[180px] flex items-center justify-center my-2">
                    <img
                      src={mag}
                      alt="Red Speaker"
                      className="max-h-full max-w-full object-contain group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>

                  <div className="flex items-center justify-around border-t border-gray-100 pt-3 text-gray-600">
                    <button className="hover:text-red-500 transition-colors p-1 cursor-pointer">
                      <i className="fa-solid fa-cart-shopping"></i>
                    </button>
                    <button className="hover:text-red-500 transition-colors p-1 cursor-pointer">
                      <i className="fa-solid fa-magnifying-glass"></i>
                    </button>
                    <button className="hover:text-red-500 transition-colors p-1 cursor-pointer">
                      <i className="fa-regular fa-heart"></i>
                    </button>
                    <button className="hover:text-red-500 transition-colors p-1 cursor-pointer">
                      <i className="fa-solid fa-rotate"></i>
                    </button>
                  </div>
                </div>

                <div className="group relative border border-gray-100 rounded-lg p-6 bg-white hover:shadow-xl transition-all duration-300 flex items-center justify-center min-h-[320px]">
                  <img
                    src={kopter} 
                    alt="iPad Pro"
                    className="max-h-[260px] max-w-full object-contain group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute bottom-4 left-6 right-6 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-around bg-white/90 backdrop-blur-sm border border-gray-100 rounded-md p-2 shadow-sm text-gray-600">
                    <button className="hover:text-red-500 transition-colors p-1 cursor-pointer">
                      <i className="fa-solid fa-cart-shopping"></i>
                    </button>
                    <button className="hover:text-red-500 transition-colors p-1 cursor-pointer">
                      <i className="fa-solid fa-magnifying-glass"></i>
                    </button>
                    <button className="hover:text-red-500 transition-colors p-1 cursor-pointer">
                      <i className="fa-regular fa-heart"></i>
                    </button>
                    <button className="hover:text-red-500 transition-colors p-1 cursor-pointer">
                      <i className="fa-solid fa-rotate"></i>
                    </button>
                  </div>
                </div>
              </div>

              <div className="flex flex-col gap-6 justify-between">
                <div className="group relative border border-gray-100 rounded-lg p-6 bg-white hover:shadow-xl transition-all duration-300 flex items-center justify-center h-[200px]">
                  <img
                    src={phone}
                    alt="Drone"
                    className="max-h-[140px] max-w-full object-contain group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute bottom-3 left-6 right-6 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-around bg-white/90 backdrop-blur-sm border border-gray-100 rounded-md p-1.5 shadow-sm text-gray-600">
                    <button className="hover:text-red-500 transition-colors p-1 cursor-pointer">
                      <i className="fa-solid fa-cart-shopping"></i>
                    </button>
                    <button className="hover:text-red-500 transition-colors p-1 cursor-pointer">
                      <i className="fa-solid fa-magnifying-glass"></i>
                    </button>
                    <button className="hover:text-red-500 transition-colors p-1 cursor-pointer">
                      <i className="fa-regular fa-heart"></i>
                    </button>
                    <button className="hover:text-red-500 transition-colors p-1 cursor-pointer">
                      <i className="fa-solid fa-rotate"></i>
                    </button>
                  </div>
                </div>

                <div className="group relative border border-gray-100 rounded-lg p-6 bg-white hover:shadow-xl transition-all duration-300 flex items-center justify-center h-[200px]">
                  <img
                    src={kalonka1}
                    alt="RGB Speaker"
                    className="max-h-[140px] max-w-full object-contain group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute bottom-3 left-6 right-6 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-around bg-white/90 backdrop-blur-sm border border-gray-100 rounded-md p-1.5 shadow-sm text-gray-600">
                    <button className="hover:text-red-500 transition-colors p-1 cursor-pointer">
                      <i className="fa-solid fa-cart-shopping"></i>
                    </button>
                    <button className="hover:text-red-500 transition-colors p-1 cursor-pointer">
                      <i className="fa-solid fa-magnifying-glass"></i>
                    </button>
                    <button className="hover:text-red-500 transition-colors p-1 cursor-pointer">
                      <i className="fa-regular fa-heart"></i>
                    </button>
                    <button className="hover:text-red-500 transition-colors p-1 cursor-pointer">
                      <i className="fa-solid fa-rotate"></i>
                    </button>
                  </div>
                </div>

                <div className="group relative border border-gray-100 rounded-lg p-6 bg-white hover:shadow-xl transition-all duration-300 flex items-center justify-center h-[200px]">
                  <img
                    src={laptop}
                    alt="MacBook"
                    className="max-h-[140px] max-w-full object-contain group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute bottom-3 left-6 right-6 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-around bg-white/90 backdrop-blur-sm border border-gray-100 rounded-md p-1.5 shadow-sm text-gray-600">
                    <button className="hover:text-red-500 transition-colors p-1 cursor-pointer">
                      <i className="fa-solid fa-cart-shopping"></i>
                    </button>
                    <button className="hover:text-red-500 transition-colors p-1 cursor-pointer">
                      <i className="fa-solid fa-magnifying-glass"></i>
                    </button>
                    <button className="hover:text-red-500 transition-colors p-1 cursor-pointer">
                      <i className="fa-regular fa-heart"></i>
                    </button>
                    <button className="hover:text-red-500 transition-colors p-1 cursor-pointer">
                      <i className="fa-solid fa-rotate"></i>
                    </button>
                  </div>
                </div>
              </div>

              <div className="flex flex-col gap-6">
                <div className="group relative border border-gray-100 rounded-lg p-6 bg-white hover:shadow-xl transition-all duration-300 flex items-center justify-center min-h-[350px]">
                  <img
                    src={kamera}
                    alt="iPhone 12"
                    className="max-h-[280px] max-w-full object-contain group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute bottom-4 left-6 right-6 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-around bg-white/90 backdrop-blur-sm border border-gray-100 rounded-md p-2 shadow-sm text-gray-600">
                    <button className="hover:text-red-500 transition-colors p-1 cursor-pointer">
                      <i className="fa-solid fa-cart-shopping"></i>
                    </button>
                    <button className="hover:text-red-500 transition-colors p-1 cursor-pointer">
                      <i className="fa-solid fa-magnifying-glass"></i>
                    </button>
                    <button className="hover:text-red-500 transition-colors p-1 cursor-pointer">
                      <i className="fa-regular fa-heart"></i>
                    </button>
                    <button className="hover:text-red-500 transition-colors p-1 cursor-pointer">
                      <i className="fa-solid fa-rotate"></i>
                    </button>
                  </div>
                </div>

                <div className="group relative border border-gray-100 rounded-lg p-6 bg-white hover:shadow-xl transition-all duration-300 flex items-center justify-center min-h-[270px]">
                  <img
                    src={naushniki}
                    alt="Red Headphones"
                    className="max-h-[200px] max-w-full object-contain group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute bottom-4 left-6 right-6 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-around bg-white/90 backdrop-blur-sm border border-gray-100 rounded-md p-2 shadow-sm text-gray-600">
                    <button className="hover:text-red-500 transition-colors p-1 cursor-pointer">
                      <i className="fa-solid fa-cart-shopping"></i>
                    </button>
                    <button className="hover:text-red-500 transition-colors p-1 cursor-pointer">
                      <i className="fa-solid fa-magnifying-glass"></i>
                    </button>
                    <button className="hover:text-red-500 transition-colors p-1 cursor-pointer">
                      <i className="fa-regular fa-heart"></i>
                    </button>
                    <button className="hover:text-red-500 transition-colors p-1 cursor-pointer">
                      <i className="fa-solid fa-rotate"></i>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </section>

          <section className="bg-[#F4F9FC] py-16 px-4 my-12">
      <div className="max-w-[1140px] mx-auto flex flex-col md:flex-row items-center justify-between gap-8">
        
        <div className="max-w-xl text-left">
          <p className="text-xs uppercase tracking-widest text-red-300 font-bold mb-2">
            USER CONTACT
          </p>
          <h2 className="text-2xl md:text-3xl font-extrabold text-gray-900 mb-3">
            Contact Us for those interested.
          </h2>
          <p className="text-xs text-gray-500 leading-relaxed">
            The standard chunk of Lorem Ipsum used since the is reproduced below for those interested.
          </p>
        </div>

        <form 
          onSubmit={(e) => e.preventDefault()} 
          className="w-full md:w-auto flex items-center shadow-sm"
        >
          <input
            type="email"
            placeholder="Enter your email address"
            className="w-full md:w-[320px] bg-white text-xs text-gray-700 px-4 py-3 border border-gray-200 border-r-0 rounded-l focus:outline-none placeholder:text-gray-400"
            required
          />
          <button
            type="submit"
            className="bg-[#2B80C5] hover:bg-[#236da9] text-white text-xs font-semibold uppercase px-6 py-3 rounded-r transition-colors duration-300 cursor-pointer whitespace-nowrap"
          >
            SUBSCRIBE
          </button>
        </form>

      </div>
    </section>



        </main>
      </div>


      <footer className="bg-[#060D15] text-gray-400 py-16 px-4">
      <div className="max-w-[1140px] mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-8">
        
        <div className="flex flex-col items-start gap-4">
          <div className="flex items-center gap-2">
            <img 
              src={logo1}
              alt="LINKEDTECH" 
              className="h-8 object-contain" 
            />
            <span className="text-white text-xs font-bold tracking-wider">
              LINKEDTECH
            </span>
          </div>
          <p className="text-xs text-gray-400 leading-relaxed">
            STORE - worldwide fashion store since 1978. We sell over 1000+ branded products on our web-site.
          </p>
        </div>

        <div>
          <h3 className="text-white text-xs font-bold uppercase tracking-wider mb-5">
            INFORMATION
          </h3>
          <ul className="flex flex-col gap-2.5 text-xs">
            <li><a href="#" className="hover:text-white transition-colors">New Collection</a></li>
            <li><a href="#" className="hover:text-white transition-colors">About Store</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Contact Us</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Latest News</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Our Sitemap</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Orders History</a></li>
          </ul>
        </div>

        <div>
          <h3 className="text-white text-xs font-bold uppercase tracking-wider mb-5">
            FOOTER MENU
          </h3>
          <ul className="flex flex-col gap-2.5 text-xs">
            <li><a href="#" className="hover:text-white transition-colors">Instagram profile</a></li>
            <li><a href="#" className="hover:text-white transition-colors">New Collection</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Contact Us</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Latest News</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Terms & Conditions</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Purchase Theme</a></li>
          </ul>
        </div>

        <div>
          <h3 className="text-white text-xs font-bold uppercase tracking-wider mb-5">
            USEFUL LINKS
          </h3>
          <ul className="flex flex-col gap-2.5 text-xs">
            <li><a href="#" className="hover:text-white transition-colors">Instagram profile</a></li>
            <li><a href="#" className="hover:text-white transition-colors">New Collection</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Contact Us</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Latest News</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Terms & Conditions</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Purchase Theme</a></li>
          </ul>
        </div>

        <div className="flex flex-col justify-between gap-4">
          <div>
            <h3 className="text-white text-xs font-bold uppercase tracking-wider mb-5">
              ABOUT THE STORE
            </h3>
            <p className="text-xs text-gray-400 leading-relaxed mb-6">
              STORE - worldwide fashion store since 1978. We sell over 1000+ branded products on our web-site.
            </p>

            <div className="flex items-center gap-4 text-gray-400 text-sm mb-6">
              <a href="https://www.facebook.com/?locale=ru_RU" className="hover:text-white transition-colors"><i className="fa-brands fa-facebook-f"></i></a>
              <a href="https://www.instagram.com/](https://www.instagram.com/" className="hover:text-white transition-colors"><i className="fa-brands fa-instagram"></i></a>
              <a href="https://x.com/](https://x.com/" className="hover:text-white transition-colors"><i className="fa-brands fa-twitter"></i></a>
              <a href="https://www.linkedin.com/](https://www.linkedin.com/" className="hover:text-white transition-colors"><i className="fa-brands fa-linkedin-in"></i></a>
              <a href="https://www.youtube.com/](https://www.youtube.com/" className="hover:text-white transition-colors"><i className="fa-brands fa-youtube"></i></a>
            </div>
          </div>

          <div className="flex items-center gap-2 text-xs text-gray-300 cursor-pointer hover:text-white transition-colors">
            <i className="fa-solid fa-globe"></i>
            <span>English</span>
            <i className="fa-solid fa-chevron-down text-[10px]"></i>
          </div>
        </div>

      </div>
    </footer>

      <Login isOpen={isOpen} onClose={() => setIsOpen(false)} />
    </div>
  );
}

export default App;
